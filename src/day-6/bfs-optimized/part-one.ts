import { buildAdjacency, getCorners, getEdgeSize } from './shared.ts'

type BFSShortCircuit = (corner: number, distance: number) => boolean

/*
 * Optimizations:
 * - corners are computed in a single run instead of updating a set
 * - BFS runs reduced to 2 instead of 4
 * - 2nd BFS run can now stop if the middle gets found
 */
export function partOneBFSTwoCorners(connections: Map<number, number[]>): number {
    // Part 1, Step 1: Build an adjacency list for all nodes and compute the corners
    const adjacency = buildAdjacency(connections)
    const corners = getCorners(adjacency)

    // Part 1, Step 2: Compute the length of the square edge
    const squareEdgeSize = getEdgeSize(adjacency, corners)

    // Part 1, Step 3: Run BFS from a corner and determine the distances for each node
    const referenceCornerIndex = 0
    const referenceCornerDistances = getDistanceOrMiddle(adjacency, corners[referenceCornerIndex]!)

    if (!(referenceCornerDistances instanceof Map)) {
        throw new Error('Failed to calculate distances for the reference corner!')
    }

    // Part 1, Step 4: Find an adjacent corner
    const adjacentCornerIndex = corners.findIndex(
        (corner, index) => referenceCornerIndex !== index && referenceCornerDistances.get(corner) === squareEdgeSize - 1,
    )

    if (adjacentCornerIndex === -1) {
        throw new Error('Failed to find an adjacent corner for the reference corner!')
    }

    // Part 1, Step 5: Run another BFS from the adjacent corner and check the distances to find the middle
    const middleChecker: BFSShortCircuit = (corner: number, distanceToAdjacentCorner: number) =>
        distanceToAdjacentCorner === squareEdgeSize - 1 && referenceCornerDistances.get(corner) === squareEdgeSize - 1
    const middle = getDistanceOrMiddle(adjacency, corners[adjacentCornerIndex]!, middleChecker)

    if (typeof middle !== 'number') {
        throw new Error('The specified setup has no middle node!')
    }

    return middle
}

/*
 * Helper method that either:
 * - builds distance grids for the adjacent corner using BFS.
 * - finds the node that has the same distance to both the adjacent and reference corner
 */
function getDistanceOrMiddle(adjacency: Map<number, number[]>, corner: number, stopWhen?: BFSShortCircuit): Map<number, number> | number {
    const distance = new Map<number, number>() // Node numbers aren't incremental
    const queue: number[] = [corner]
    let queueHead = 0 // Manual queue head tracking to avoid O(n)

    distance.set(corner, 0)

    while (queueHead < queue.length) {
        const current = queue[queueHead]!
        queueHead++

        for (const next of adjacency.get(current)!) {
            if (!distance.has(next)) {
                const distanceToAdjacentCorner = distance.get(current)! + 1
                distance.set(next, distanceToAdjacentCorner)
                if (stopWhen && stopWhen(next, distanceToAdjacentCorner)) {
                    return next
                }

                queue.push(next)
            }
        }
    }

    return distance
}
