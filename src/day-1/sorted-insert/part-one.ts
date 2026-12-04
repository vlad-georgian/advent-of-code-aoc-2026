import { shiftAndInsert, type Node } from '../shared.ts'

const topK: number = 3

/*
 * Method: Hashmap for the frequency count + sorted inserts in a capped array
 */
export function partOneSortedInsert(containerIDs: string[]): number {
    if (!containerIDs?.length) {
        throw new Error('No container IDs provided')
    }

    const occurrences: Map<number, number> = new Map()
    for (let containerIDraw of containerIDs) {
        const containerID = Number(containerIDraw)
        const occurrence = occurrences.get(containerID) ?? 0
        occurrences.set(containerID, occurrence + 1)
    }

    const frequentContainerIDs: Node[] = []

    for (const [id, count] of occurrences) {
        const item: (typeof frequentContainerIDs)[number] = { id, count }
        let shiftIndex = frequentContainerIDs.findIndex((candidate) => candidate.count < count)

        // Fill the initial k values in a sorted manner
        if (frequentContainerIDs.length < topK) {
            if (shiftIndex == -1) {
                frequentContainerIDs.push(item)
            } else {
                shiftAndInsert(frequentContainerIDs, item, shiftIndex)
            }

            continue
        }

        // If we already have k values, and they're all more frequent, skip the current ID
        if (shiftIndex === -1) {
            continue
        }

        shiftAndInsert(frequentContainerIDs, item, shiftIndex)
        frequentContainerIDs.pop()
    }

    return frequentContainerIDs.reduce((accumulator, current) => current.id * accumulator, 1)
}
