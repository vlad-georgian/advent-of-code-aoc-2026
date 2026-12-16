import type { LightingSystem } from '../params.ts'

import { findTransformForLight, getPinnedLight, getActualCoordsForLight, type Coords } from '../shared.ts'
import { buildAdjacency, getCorners, getEdgeSize, type CornerDistances } from './shared.ts'

/*
 * Optimizations:
 * - corners are computed in a single run after the adjacency list is built, instead of constantly maintaining a set
 * - total BFS runs reduced to 2 instead of 4 since you only need a reference corner + an adjacent one
 * - adjacent corners are determined during the BFS runs
 * - corner-relative coords are build only for the relevant lights (3 known lights + 1 target light)
 */
export function partTwoBFSTwoCorners(connections: Map<number, number[]>, { targetLight, knownLightsCoords }: LightingSystem): [number, number] {
    // Part 1, Step 1: Build an adjacency list for all nodes and compute the corners
    const adjacency = buildAdjacency(connections)
    const corners = getCorners(adjacency)

    // Part 1, Step 2: Compute the length of the square edge
    const squareEdgeSize = getEdgeSize(adjacency, corners)

    // Part 1, Step 3: Run BFS from 2 adjacent corners and determine the distances for each node
    const cornerDistances = getDistancesForCorners(adjacency, corners, squareEdgeSize)

    // Part 2, Step 1: Relative to the reference corners, compute the coords for each node
    const relevantLights = [targetLight, ...Array.from(knownLightsCoords).map((knownLight) => knownLight[0])]
    const cornerRelativeCoords = buildCornerRelativeCoords(cornerDistances, squareEdgeSize, relevantLights)

    // Part 2, Step 2: Pin the square on the first known light position, then rotate/flip the square until the other known lights also match their positions
    const pinnedLight = getPinnedLight(knownLightsCoords, cornerRelativeCoords)
    const expectedTransform = findTransformForLight(knownLightsCoords, cornerRelativeCoords, pinnedLight)

    // Part 2, Step 3: With the square rotation/flip now known, compute the actual position of the target light
    const targetLightCoords = getActualCoordsForLight(cornerRelativeCoords, targetLight, pinnedLight, expectedTransform)

    return [targetLightCoords.row, targetLightCoords.column]
}

/*
 * Helper method that builds distance grids for relevant corners using BFS
 * Unlike the 4 BFS setup, this one automatically chooses an adjacent corner
 */
export function getDistancesForCorners(adjacency: Map<number, number[]>, corners: number[], squareEdgeSize: number): CornerDistances[] {
    const bfs = (corner: number) => {
        const distance = new Map<number, number>() // Node numbers aren't incremental
        const queue: number[] = [corner]
        let queueHead = 0 // Manual queue head tracking to avoid O(n)

        distance.set(corner, 0)

        while (queueHead < queue.length) {
            const current = queue[queueHead]!
            queueHead++

            for (const next of adjacency.get(current)!) {
                if (!distance.has(next)) {
                    distance.set(next, distance.get(current)! + 1)
                    queue.push(next)
                }
            }
        }

        return distance
    }

    const referenceCornerIndex = 0
    const referenceCornerDistances = bfs(corners[referenceCornerIndex]!)

    const adjacentCornerIndex = corners.findIndex(
        (corner, index) => referenceCornerIndex !== index && referenceCornerDistances.get(corner) === squareEdgeSize - 1,
    )

    if (adjacentCornerIndex === -1) {
        throw new Error('Failed to find an adjacent corner for the reference corner!')
    }

    const adjacentCornerDistances = bfs(corners[adjacentCornerIndex]!)

    return [
        {
            cornerIndex: referenceCornerIndex,
            distances: referenceCornerDistances,
        },
        {
            cornerIndex: adjacentCornerIndex,
            distances: adjacentCornerDistances,
        },
    ]
}

// Helper method that computes light positions relative to the reference corners
function buildCornerRelativeCoords(cornerDistances: CornerDistances[], squareEdgeSize: number, relevantLights: number[]): Map<number, Coords> {
    const coords = new Map<number, Coords>()

    if (cornerDistances.length !== 2) {
        throw new Error('At least 2 adjacent corners are required to build relative node coords')
    }

    for (let light of relevantLights) {
        let referenceCornerDistance = cornerDistances[0]!.distances.get(light)!
        let adjacentCornerDistance = cornerDistances[1]!.distances.get(light)!

        const row = (referenceCornerDistance + adjacentCornerDistance - squareEdgeSize + 1) / 2
        const column = referenceCornerDistance - row

        coords.set(light, { row, column })
    }

    // for (let lightAdjacency of adjacency) {
    //     let light = lightAdjacency[0]
    //     let referenceCornerDistance = cornerDistances[0]!.distances.get(light)!
    //     let adjacentCornerDistance = cornerDistances[1]!.distances.get(light)!

    //     const row = (referenceCornerDistance + adjacentCornerDistance - squareEdgeSize + 1) / 2
    //     const column = referenceCornerDistance - row

    //     coords.set(light, { row, column })
    // }

    return coords
}
