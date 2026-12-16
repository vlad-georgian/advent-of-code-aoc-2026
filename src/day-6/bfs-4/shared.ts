/*
 * Helper method that build the adjacency table; also ensures implicit connections are included
 * The list of corners is also build here, on the fly; it's more efficient to do it separately though
 */
export function buildAdjacencyAndCorners(connections: Map<number, number[]>): [Map<number, number[]>, Set<number>] {
    if (!connections?.size) {
        throw new Error('No connections provided')
    }

    const adjacency = new Map<number, number[]>()
    const corners = new Set<number>()

    // Helper method that adds unique adjacent lights and remembers the corners
    const registerAdjacency = (light: number, lightsConnected: number[]) => {
        let existingConnections = adjacency.get(light) || []

        if (existingConnections && lightsConnected?.length) {
            for (const candidate of lightsConnected) {
                if (!existingConnections.includes(candidate)) {
                    existingConnections.push(candidate)
                }
            }
        }

        adjacency.set(light, existingConnections)

        // Build the list of corners on the fly
        if (existingConnections.length === 2) {
            corners.add(light)
        } else if (existingConnections.length > 2) {
            corners.delete(light)
        }
    }

    for (const [light, connectedLights] of connections) {
        registerAdjacency(light, connectedLights)

        for (const connectedLight of connectedLights) {
            registerAdjacency(connectedLight, [light])
        }
    }

    return [adjacency, corners]
}

// Helper method that determines the square edge length; it should always be sqrt(node_count) - 1
export function getEdgeSize(adjacency: Map<number, number[]>, corners: Set<number>): number {
    const squareEdgeSize: number = Math.sqrt(adjacency.size)

    if (corners.size !== 4 || squareEdgeSize - Math.floor(squareEdgeSize) > 0) {
        throw new Error(`The provided lights don't form a square!`)
    }

    if (!(squareEdgeSize % 2)) {
        throw new Error('The square does not have a middle!')
    }

    return squareEdgeSize
}

/*
 * Helper method that builds distance grids for each corner using BFS
 * This implementation is inefficient because it does 4 BFS runs
 * Check the 'bfs-optimized' directory for the optimal version
 */
export function getDistancesForCorners(adjacency: Map<number, number[]>, corners: Set<number>): Map<number, number>[] {
    let distances: Map<number, number>[] = []

    // Run a BFS for each corner
    for (const corner of corners) {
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
        distances.push(distance)
    }

    return distances
}
