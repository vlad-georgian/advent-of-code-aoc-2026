/*
 * Method: Recursive DFS over an implicit graph where -
    - edge = button press
    - node = display value
 */
export function partOneDFS(buttons: string[]): number {
    if (!buttons?.length) {
        throw new Error('No buttons provided')
    }

    const results = new Set<number>()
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

    const dfs = (result: number, parts: string, depth: number): void => {
        if (!depth) {
            results.add(result)
            return
        }

        for (const [index, press] of presses.entries()) {
            dfs(press(result), parts + buttons[index], depth - 1)
        }
    }

    dfs(0, '', 3)

    return Array.from(results).reduce((result, current) => result + current, 0)
}
