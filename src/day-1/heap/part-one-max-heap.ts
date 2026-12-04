import { Heap, type Node } from '../shared.ts'

const topK: number = 3

/*
 * Method: Hashmap for the frequency count + a heap for determining top occurrences
 */
export function partOneHeap(containerIDs: string[]): number {
    if (!containerIDs?.length) {
        throw new Error('No container IDs provided')
    }

    const occurrences: Map<number, number> = new Map()
    for (let containerIDraw of containerIDs) {
        const containerID = Number(containerIDraw)
        const occurrence = occurrences.get(containerID) ?? 0
        occurrences.set(containerID, occurrence + 1)
    }

    /*
     * The condition for the ordering within the heap
     * While I prefer smaller IDs, AOC doesn't explicitly what happens when multiple packages have the same frequency
     */
    const mostFrequentFirst = (a: Node, b: Node) => a.count - b.count || b.id - a.id
    const heap = new Heap<Node>(mostFrequentFirst)

    for (const [id, count] of occurrences) {
        if (heap.size < topK) {
            heap.push({ id, count })
        } else if (count > heap.peek()!.count) {
            heap.pop()
            heap.push({ id, count })
        }
    }

    let result: number = 1
    let item = heap.pop()

    while (item) {
        result *= item.id
        item = heap.pop()
    }

    return result
}
