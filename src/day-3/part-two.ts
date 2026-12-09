export function partTwoBrute(maps: string[][][]): number[] {
    if (!maps?.length) {
        throw new Error('No maps provided')
    }

    let squares: number[] = []

    for (const [mapIndex, map] of maps.entries()) {
        // console.log('new square', mapIndex)
        squares[mapIndex] = countSquaresFaster(map)
    }

    return squares
}

//O(h·w·min(h,w)^2)
function countSquares(map: string[][]): number {
    let squares = 0

    const checkCorners = (rowIndex: number, colIndex: number, squareSize: number, rotationOffset: number): boolean => {
        // console.log('checking', rowIndex, colIndex, squareSize, rotationOffset)
        // Check overflows
        let rowCoords: number[] = [rowIndex, rowIndex + rotationOffset, rowIndex - rotationOffset + squareSize, rowIndex + squareSize]
        let colCoords: number[] = [colIndex, colIndex - rotationOffset + squareSize, colIndex - rotationOffset, colIndex - 2 * rotationOffset + squareSize]

        if (
            rowCoords.findIndex((coord) => coord < 0 || coord > map.length - 1) !== -1 ||
            colCoords.findIndex((coord) => coord < 0 || coord > map[0]!.length - 1) !== -1
        ) {
            return false
        }

        const topLeft = map[rowCoords[0]!]![colCoords[0]!]
        const topRight = map[rowCoords[1]!]![colCoords[1]!]
        const bottomLeft = map[rowCoords[2]!]![colCoords[2]!]
        const bottomRight = map[rowCoords[3]!]![colCoords[3]!]

        // Check squares
        if ([topLeft, topRight, bottomRight, bottomLeft].includes('.')) {
            return false
        }

        return true
    }

    for (let rowIndex = 0; rowIndex < map.length - 1; rowIndex++) {
        for (let colIndex = 0; colIndex < map[rowIndex]!.length - 1; colIndex++) {
            if (map[rowIndex]![colIndex]! !== '#') {
                continue
            }

            const squareSizeLimit: number = Math.min(map[rowIndex]!.length, map.length)
            for (let squareSize = 1; squareSize < squareSizeLimit; squareSize++) {
                // console.log('checking for size', rowIndex, colIndex, squareSize)
                for (let rotationOffset = 0; rotationOffset < squareSize; rotationOffset++) {
                    if (checkCorners(rowIndex, colIndex, squareSize, rotationOffset)) {
                        // console.log('found', rowIndex, colIndex, squareSize, rotationOffset)
                        squares++
                    }
                }
            }
        }
    }

    return squares
}

//O(h·w·min(h,w)^2)
function countSquaresFaster(map: string[][]): number {
    const checkCorners = (rowIndex: number, colIndex: number, squareSize: number, rotationOffset: number): boolean => {
        /*
        offset: 0
        ...#..#..
        .........
        .........
        ...#..#..
        .........

        offset: 1
        ...#.....
        .....#...
        ..#......
        ....#....
        .........

        offset: 2
        ...#.....
        .#.......
        ....#....
        ..#......
        .........

        offset: 3
        #..#.....
        .........
        .........
        #..#.....
        .........
        */
        const topRight = map[rowIndex + rotationOffset]![colIndex - rotationOffset + squareSize]
        const bottomLeft = map[rowIndex - rotationOffset + squareSize]![colIndex - rotationOffset]
        const bottomRight = map[rowIndex + squareSize]![colIndex - 2 * rotationOffset + squareSize]

        return topRight === '#' && bottomLeft === '#' && bottomRight === '#'
    }

    const height = map.length
    const width = map[0]!.length
    let squares = 0

    for (let rowIndex = 0; rowIndex < height - 1; rowIndex++) {
        for (let colIndex = 0; colIndex < width - 1; colIndex++) {
            if (map[rowIndex]![colIndex]! !== '#') {
                continue
            }

            // "rowIndex + squareSize < height" keeps the "bottomRight" within bounds
            for (let squareSize = 1; rowIndex + squareSize < height; squareSize++) {
                const rotationMin = Math.max(0, colIndex + squareSize - width + 1) // Ensures the "topRight" corner is within bounds
                const rotationMax = Math.min(squareSize - 1, colIndex) // Ensures the "bottomLeft" corner is within bounds

                // Rotation is clockwise
                for (let rotationOffset = rotationMin; rotationOffset < rotationMax; rotationOffset++) {
                    if (checkCorners(rowIndex, colIndex, squareSize, rotationOffset)) {
                        squares++
                    }
                }
            }
        }
    }

    return squares
}
