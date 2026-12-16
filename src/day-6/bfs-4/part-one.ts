import { buildAdjacencyAndCorners, getDistancesForCorners, getEdgeSize } from './shared.ts'

export function partOneBFSFourCorners(connections: Map<number, number[]>): number {
    // Part 1, Step 1: Build an adjacency list for all nodes and compute the corners
    const [adjacency, corners] = buildAdjacencyAndCorners(connections)

    // Part 1, Step 2: Compute the length of the square edge
    const squareEdgeSize = getEdgeSize(adjacency, corners)

    // Part 1, Step 3: Run a BFS from each corner and determine the distances for each node
    const cornerDistances = getDistancesForCorners(adjacency, corners)

    // Part 1, Step 4: For every node, check that the distance to the corners is (squareEdgeSize - 1)
    for (let index of adjacency.keys()) {
        if (cornerDistances.every((distance) => distance.get(index) === squareEdgeSize - 1)) {
            return index
        }
    }

    throw new Error('The specified setup has no middle node!')
}
