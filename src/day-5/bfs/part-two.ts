import { getPresses } from '../shared.ts'

/*
 * Method: Iterative DFS over an implicit graph where -
    - edge = button press
    - node = display value
 */
export function partTwoBFS(buttons: string[]): number {
    if (!buttons?.length) {
        throw new Error('No buttons provided')
    }

    const presses = getPresses(buttons)

    /*
     * This is a modified BFS where:
     * - nodes = results
     * - edges = button presses
     */
    const visited = new Set<number>()
    let queue: number[] = [0]

    while (queue.length) {
        const nextQueue: number[] = []

        for (const node of queue) {
            for (const press of presses) {
                const result = press(node)

                if (result >= 10000) {
                    continue
                }

                if (!visited.has(result)) {
                    visited.add(result)
                    nextQueue.push(result)
                }
            }
        }

        queue = nextQueue
    }

    return Array.from(visited).reduce((result, current) => result + current, 0)
}
