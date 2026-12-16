// 8 transforms total (4 rotations + 4 flipped rotations)
export const availableTransforms: ((v: Coords) => Coords)[] = [
    (v) => ({ row: v.row, column: v.column }),
    (v) => ({ row: -v.column, column: v.row }),
    (v) => ({ row: -v.row, column: -v.column }),
    (v) => ({ row: v.column, column: -v.row }),
    (v) => ({ row: -v.row, column: v.column }),
    (v) => ({ row: -v.column, column: -v.row }),
    (v) => ({ row: v.row, column: -v.column }),
    (v) => ({ row: v.column, column: v.row }),
]

export type Transform = (typeof availableTransforms)[number]

export type Coords = {
    row: number
    column: number
}

export type LightCoords = {
    relative: Coords
    actual: Coords
}

// Helper method that ensures add new connections and discards repetitions
export function getConnections(lightsConnected: number[], existingConnections?: number[]): number[] {
    let newConnections = existingConnections || []

    // Ensure only unique values are stored
    if (newConnections && lightsConnected?.length) {
        for (const candidate of lightsConnected) {
            if (!newConnections.includes(candidate)) {
                newConnections.push(candidate)
            }
        }
    }

    return newConnections
}

// Helper method that chooses which of the known lights is used to pin the square - currently defaults to the light '1'
export function getPinnedLight(knownLights: Map<number, Coords>, lightPositions: Map<number, Coords>): LightCoords {
    let firstLight = knownLights.entries().next().value

    return {
        relative: lightPositions.get(firstLight![0])!,
        actual: firstLight![1],
    }
}

// Helper method that applies rotations/flips to the known light positions until they match the square
export function findTransformForLight(knownLights: Map<number, Coords>, lightPositions: Map<number, Coords>, pinnedLight: LightCoords): Transform {
    if (knownLights.size < 3) {
        throw new Error('You need at least 3 coordinates to properly pin the square!')
    }

    let expectedTransform: Transform | undefined

    for (const transform of availableTransforms) {
        let valid = true

        for (const [light, coords] of knownLights) {
            const relativeCoords = lightPositions.get(light)!
            const relativeDelta: Coords = {
                row: relativeCoords.row - pinnedLight.relative.row,
                column: relativeCoords.column - pinnedLight.relative.column,
            }
            const expectedDelta: Coords = {
                row: coords.row - pinnedLight.actual.row,
                column: coords.column - pinnedLight.actual.column,
            }

            const transformedDelta = transform(relativeDelta)

            if (transformedDelta.row !== expectedDelta.row || transformedDelta.column !== expectedDelta.column) {
                valid = false
                break
            }
        }

        if (valid) {
            expectedTransform = transform
        }
    }

    if (!expectedTransform) {
        throw new Error('Could not find a common rotation for the given coords!')
    }

    return expectedTransform
}

// Helper method that finds the coords for light after the square is flipped/rotated
export function getActualCoordsForLight(
    lightPositions: Map<number, Coords>,
    targetLight: number,
    pinnedLight: LightCoords,
    expectedTransform: Transform,
): Coords {
    let lightCoords = lightPositions.get(targetLight)!
    let localCoords: Coords = {
        row: lightCoords.row - pinnedLight.relative.row,
        column: lightCoords.column - pinnedLight.relative.column,
    }

    const transformedCoords = expectedTransform!(localCoords)
    const targetLightCoords: Coords = {
        row: pinnedLight.actual.row + transformedCoords.row,
        column: pinnedLight.actual.column + transformedCoords.column,
    }

    return targetLightCoords
}
