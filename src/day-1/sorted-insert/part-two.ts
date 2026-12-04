import { shiftAndInsert, type Node } from '../shared.ts'

const topK: number = 3

/*
 * Method: Hashmap for the frequency count + sorted inserts in a capped array
 */
export function partTwoSortedInsert(containerIDs: string[]): number {
    if (!containerIDs?.length) {
        throw new Error('No container IDs provided')
    }

    const occurrences: Map<number, number> = new Map()
    for (let containerIDraw of containerIDs) {
        const containerID = Number(containerIDraw)
        const occurrence = occurrences.get(containerID) ?? 0
        occurrences.set(containerID, occurrence + 1)
    }

    const infrequentContainerIDs: Node[] = []
    for (const [id, count] of occurrences) {
        const item: (typeof infrequentContainerIDs)[number] = { id, count }
        let shiftIndex = infrequentContainerIDs.findIndex((candidate) => candidate.count > count)

        // Fill the initial k values in a sorted manner
        if (infrequentContainerIDs.length < topK) {
            if (shiftIndex == -1) {
                infrequentContainerIDs.push(item)
            } else {
                shiftAndInsert(infrequentContainerIDs, item, shiftIndex)
            }

            continue
        }

        // If we already have k values, and they're all less frequent, skip the current ID
        if (shiftIndex === -1) {
            continue
        }

        shiftAndInsert(infrequentContainerIDs, item, shiftIndex)
        infrequentContainerIDs.pop()
    }

    return infrequentContainerIDs.reduce((accumulator, current) => current.id * accumulator, 1)
}
