export function getPresses(buttons: string[]): ((a: number) => number)[] {
    return buttons.map((button): ((a: number) => number) => {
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
}
