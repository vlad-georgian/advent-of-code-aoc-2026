export function partOneBrute(programs: string[]): number[] {
    if (!programs?.length) {
        throw new Error('No program provided')
    }

    const pattern: string = 'roygbv'
    const distances: number[] = []

    for (let program of programs) {
        let lastPosition = 0
        let distance = 0

        for (let char of program) {
            const foundPosition = pattern.indexOf(char)

            if (foundPosition === -1) {
                throw new Error('Illegal character found while parsing the program!')
            }

            distance += (foundPosition - lastPosition + pattern.length) % pattern.length || pattern.length
            lastPosition = foundPosition
        }

        distances.push(distance)
    }

    return distances
}
