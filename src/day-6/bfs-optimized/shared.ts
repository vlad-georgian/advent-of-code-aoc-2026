import { getConnections } from '../shared.ts'

export type CornerDistances = {
    cornerIndex: number
    distances: Map<number, number>
}

// Helper method that build the adjacency table; also ensures implicit connections are included
export function buildAdjacency(connections: Map<number, number[]>): Map<number, number[]> {
    if (!connections?.size) {
        throw new Error('No connections provided')
    }

    const adjacency = new Map<number, number[]>()

    for (const [light, connectedLights] of connections) {
        adjacency.set(light, getConnections(connectedLights, adjacency.get(light)))

        for (const connectedLight of connectedLights) {
            adjacency.set(connectedLight, getConnections([light], adjacency.get(connectedLight)))
        }
    }

    return adjacency
}

// Helper method that extracts the 4 corners from an adjacency table; a corner will always have 2 connections to other nodes
export function getCorners(adjacency: Map<number, number[]>): number[] {
    const corners: number[] = []

    for (let lightAdjacency of adjacency) {
        if (lightAdjacency[1].length === 2) {
            corners.push(lightAdjacency[0])
        }
    }

    return corners
}

// Helper method that determines the square edge length; it should always be sqrt(node_count) - 1
export function getEdgeSize(adjacency: Map<number, number[]>, corners: number[]): number {
    // Disregard invalid data
    const squareEdgeSize: number = Math.sqrt(adjacency.size)

    if (corners.length !== 4 || squareEdgeSize - Math.floor(squareEdgeSize) > 0) {
        throw new Error(`The provided lights don't form a square!`)
    }

    if (!(squareEdgeSize % 2)) {
        throw new Error('The square does not have a middle!')
    }

    return squareEdgeSize
}
