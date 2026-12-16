import type { LightingSystem } from '../params.ts'

import { findTransformForLight, getPinnedLight, getActualCoordsForLight, type Coords } from '../shared.ts'
import { buildAdjacencyAndCorners, getDistancesForCorners, getEdgeSize } from './shared.ts'

/*
Given the following square:
01 02 03 04 05
11 12 13 14 15
21 22 23 24 25
31 32 33 34 35
41 42 43 44 45

1) Get adjacent corners
edge_size => sqrt(25 nodes) = 5
adjacent corner => max 2 connections && (distance = edge_size - 1)
opposing corner => max 2 connections && (distance = (edge_size - 1) * 2)

distances(from node 01):
00 01 02 03 04
01 02 03 04 05
02 03 04 05 06
03 04 05 06 07
04 05 06 07 08

distances(from node 05):
04 03 02 01 00
05 04 03 02 01
06 05 04 03 02
07 06 05 04 03
08 07 06 05 04

2) Calculate node coords relative to those 2 corners: d = row + column
distance_corner_1 = row + column
distance_corner_2 = row + |column-(edge_size-1)| = row + edge_size-1-column       since: column <= edge_size-1
Solution for node "22" (by adding up):
3 = r + c
5 = r + n-1-c
=> 8 = r + c + r + (n−1−c) = 2r + n − 1 => r = (8 - n + 1) / 2 => row 2 => column 1

3) Determine the rotation/shift/flip of the square so that all the predetermined lights match their positions
    - anchor the first light; this fixes the shift
    - determine the rotation/flip by comparing the relative coords (point 2) and the real coords
    - use the rotation/flip to predict positions for lights 2 & 3
4) Once the prediction holds true, you can use the same operation to determine the real position of the target light (2026)
*/

export function partTwoBFSFourCorners(connections: Map<number, number[]>, { targetLight, knownLightsCoords }: LightingSystem): [number, number] {
    // Part 1, Step 1: Build an adjacency list for all nodes and compute the corners
    const [adjacency, corners] = buildAdjacencyAndCorners(connections)

    // Part 1, Step 2: Compute the length of the square edge
    const squareEdgeSize = getEdgeSize(adjacency, corners)

    // Part 1, Step 3: Run a BFS from each corner and determine the distances for each node
    const cornerDistances = getDistancesForCorners(adjacency, corners)

    // Part 2, Step 1: Pick a reference corner and determine one of its adjacent corners
    const [referenceCornerIndex, adjacentCornerIndex] = getReferenceCorners(corners, cornerDistances, squareEdgeSize)

    // Part 2, Step 2: Relative to the reference corners, compute the coords for each node
    const referenceCornersDistances = [cornerDistances[referenceCornerIndex]!, cornerDistances[adjacentCornerIndex]!]
    const cornerRelativeCoords = buildCornerRelativeCoords(adjacency, referenceCornersDistances, squareEdgeSize)

    if (!cornerRelativeCoords.has(targetLight)) {
        throw new Error(`The target light does not exist in the given square: ${targetLight}`)
    }

    // Part 2, Step 3: Pin the square on the first known light position, then rotate/flip the square until the other known lights also match their positions
    const pinnedLight = getPinnedLight(knownLightsCoords, cornerRelativeCoords)
    const expectedTransform = findTransformForLight(knownLightsCoords, cornerRelativeCoords, pinnedLight)

    // Part 2, Step 4: With the square rotation/flip now known, compute the actual position of the target light
    const targetLightCoords = getActualCoordsForLight(cornerRelativeCoords, targetLight, pinnedLight, expectedTransform)

    return [targetLightCoords.row, targetLightCoords.column]
}

function getReferenceCorners(corners: Set<number>, distances: Map<number, number>[], squareEdgeSize: number): [number, number] {
    const allCorners = Array.from(corners)
    let referenceCornerIndex = 0
    let adjacentCornerIndex = -1

    for (const [index, corner] of allCorners.entries()) {
        if (distances[referenceCornerIndex]!.get(corner) !== squareEdgeSize - 1) {
            continue
        }

        adjacentCornerIndex = index
        break
    }

    return [referenceCornerIndex, adjacentCornerIndex]
}

// Helper method that computes light positions relative to the reference corners
function buildCornerRelativeCoords(adjacency: Map<number, number[]>, cornerDistances: Map<number, number>[], squareEdgeSize: number): Map<number, Coords> {
    const coords = new Map<number, Coords>()

    for (let lightAdjacency of adjacency) {
        let light = lightAdjacency[0]
        let referenceCornerDistance = cornerDistances[0]!.get(light)!
        let adjacentCornerDistance = cornerDistances[1]!.get(light)!

        const row = (referenceCornerDistance + adjacentCornerDistance - squareEdgeSize + 1) / 2
        const column = referenceCornerDistance - row

        coords.set(light, { row, column })
    }

    return coords
}
