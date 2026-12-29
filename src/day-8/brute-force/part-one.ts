export function partOneBrute(seed: string, start = 60, length = 8): string {
    if (!seed?.length) {
        throw new Error('No locations provided')
    }

    let step = 0
    let password = ''

    while (seed.length < start + length) {
        step++
        for (let i = step - 1 + step - 1; i >= step - 1; i--) {
            seed += seed[i]
        }
    }

    password = seed.slice(start - 1, start + length - 1)

    return password
}
