export function partTwoBrute(maps: string[][][]): number[] {
    if (!maps?.length) {
        throw new Error('No maps provided')
    }

    let squares: number[] = []

    for (const [mapIndex, map] of maps.entries()) {
        // console.log('new square', mapIndex)
        squares[mapIndex] = countSquares(map)
    }

    return squares
}

//O(h·w·min(h,w)^2)
function countSquares(map: string[][]): number {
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
