import { partOneBrute } from './part-one.ts'
import { partTwoBrute } from './part-two.ts'

function parse(input: string): string[] {
    return input.toString().trimEnd().split(/\r?\n/)
}

function* solve(input: string): Generator<(string | number)[]> {
    const lines = parse(input)

    yield ['Day 4: Perilous Pier - Part 1 (Brute force)', 'Required instructions', partOneBrute(lines)]
    return ['Day 4: Perilous Pier - Part 2 (Brute force)', 'Required instructions', partTwoBrute(lines)]
}

export { parse, solve }
