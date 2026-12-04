const topK: number = 3

/*
 * Method: Hashmap for the frequency count + sort the whole array
 */
export function partTwoBrute(containerIDs: string[]): number {
    if (!containerIDs?.length) {
        throw new Error('No container IDs provided')
    }

    const occurrences: Map<number, number> = new Map()
    for (let containerIDraw of containerIDs) {
        const containerID = Number(containerIDraw)
        const occurrence = occurrences.get(containerID) ?? 0
        occurrences.set(containerID, occurrence + 1)
    }

    return Array.from(occurrences)
        .sort((a, b) => a[1] - b[1])
        .slice(0, topK)
        .reduce((accumulator, current) => current[0] * accumulator, 1)
}
