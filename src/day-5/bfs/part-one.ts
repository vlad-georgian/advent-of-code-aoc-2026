import { getPresses } from '../shared.ts'

/*
 * Method: Recursive DFS over an implicit graph where -
    - edge = button press
    - node = display value
 */
export function partOneBFS(buttons: string[]): number {
    if (!buttons?.length) {
        throw new Error('No buttons provided')
    }

    const presses = getPresses(buttons)

    /*
     * This is a modified BFS where:
     * - nodes = results
     * - edges = button presses
     * - queue check replaced by a set number of steps
     */
    const visited = new Set<number>()
    let queue: number[] = [0]
    let step = 0

    while (step < 3) {
        const nextQueue: number[] = []

        for (const node of queue) {
            for (const press of presses) {
                const result = press(node)
                if (!visited.has(result)) {
                    visited.add(result)
                    nextQueue.push(result)
                }
            }
        }

        queue = nextQueue
        step++
    }

    return Array.from(visited).reduce((result, current) => result + current, 0)
}
