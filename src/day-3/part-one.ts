export function partOneBrute(maps: string[][][]): number[] {
    if (!maps?.length) {
        throw new Error('No maps provided')
    }

    let squares: number[] = []

    for (const [mapIndex, map] of maps.entries()) {
        squares[mapIndex] = countSquares(map)
    }

    return squares
}

// O(n*m*min(n,m))
function countSquares(map: string[][]): number {
    let squares = 0

    for (let rowIndex = 0; rowIndex < map.length - 1; rowIndex++) {
        for (let colIndex = 0; colIndex < map[rowIndex]!.length - 1; colIndex++) {
            if (map[rowIndex]![colIndex]! !== '#') {
                continue
            }

            const squareSizeLimit: number = Math.min(map[rowIndex]!.length - colIndex, map.length - rowIndex)
            for (let squareSize = 1; squareSize < squareSizeLimit; squareSize++) {
                const topRight = map[rowIndex]![colIndex + squareSize]
                const bottomLeft = map[rowIndex + squareSize]![colIndex]
                const bottomRight = map[rowIndex + squareSize]![colIndex + squareSize]

                if ([topRight, bottomLeft, bottomRight].includes('.')) {
                    continue
                }

                squares++
            }
        }
    }

    return squares
}
