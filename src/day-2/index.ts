import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

function* solve(input: string): Generator<(string | number)[]> {
    const lines = parse(input)

    yield ['Day 2: Fulminating Farmland - Part 1 (Brute force)', 'Distance', partOneBrute(lines).join(',')]
    return ['Day 2: Fulminating Farmland - Part 2 (Brute force)', 'Distance', partTwoBrute(lines).join(',')]
}

export { parse, solve }
