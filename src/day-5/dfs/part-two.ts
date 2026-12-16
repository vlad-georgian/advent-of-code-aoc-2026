/*
 * Method: Iterative DFS over an implicit graph where -
    - edge = button press
    - node = display value
 */
export function partTwoDFS(buttons: string[]): number {
    if (!buttons?.length) {
        throw new Error('No buttons provided')
    }

    const presses = buttons.map((button): ((a: number) => number) => {
        const dataRaw = button.match(/\[(?<content>\S+)\]/)
        const valueRaw = dataRaw?.groups?.content
        if (!valueRaw) {
            throw new Error(`Invalid button format: ${button}`)
        }

        if (valueRaw === 'oct') {
            return (n: number) => Number(n.toString(8))
        } else if (valueRaw === 'bksp') {
            return (n: number) => Math.floor(n / 10)
        } else if (valueRaw.startsWith('*')) {
            return (n: number) => n * Number(valueRaw.substring(1))
        } else if (valueRaw.startsWith('/')) {
            return (n: number) => Math.floor(n / Number(valueRaw.substring(1)))
        } else if (valueRaw.includes('->')) {
            const parts = valueRaw.split('->')
            return (n: number) => Number(n.toString().replaceAll(parts[0]!, parts[1]!))
        } else {
            return (n: number) => n * 10 + Number(valueRaw)
        }
    })

    const visited = new Set<number>()
    const stack: number[] = [0]

    while (stack.length) {
        const resultLast = stack.pop()!

        for (const press of presses) {
            const resultNew = press(resultLast)

            if (resultNew < 10000 && !visited.has(resultNew)) {
                visited.add(resultNew)
                stack.push(resultNew)
            }
        }
    }

    return Array.from(visited).reduce((result, current) => result + current, 0)
}
