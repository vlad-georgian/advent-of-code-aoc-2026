export function partTwoBrute(programs: string[]): number[] {
    if (!programs?.length) {
        throw new Error('No program provided')
    }

    const pattern: string = 'roygbv'
    const distances: number[] = []

    for (let program of programs) {
        let currentIndex = 0
        let previousIndex = 0
        let distance = 0
        let frequency: Map<string, number> = new Map()

        for (let char of program) {
            let oldFrequency = frequency.get(char)
            if (!oldFrequency && !pattern.includes(char)) {
                throw new Error('Invalid character in provided program!')
            }

            frequency.set(char, (oldFrequency || 0) + 1)
        }

        while (frequency.size) {
            const charFrequency = frequency.get(pattern[currentIndex]!)

            if (charFrequency) {
                const delta = (currentIndex - previousIndex + pattern.length) % pattern.length || pattern.length
                distance += delta + (charFrequency - 1) * pattern.length

                frequency.delete(pattern[currentIndex]!)

                previousIndex = currentIndex
            }

            currentIndex = (currentIndex - 1 + pattern.length) % pattern.length
        }

        distances.push(distance)
    }

    return distances
}
