export type Dataset = 'sample' | 'input'
export type Part = 1 | 2
export type Answer = string | number | (string | number)[]

type Approach<Input> = {
    name: string
    optimal?: boolean
    solve: (input: Input, dataset: Dataset) => Answer | Promise<Answer>
}

type PuzzlePart<Input> = { answerLabel: string; approaches: Approach<Input>[] }

type PuzzleDefinition<Input> = {
    day: number
    title: string
    parse: (raw: string) => Input | Promise<Input>
    parts: Record<Part, PuzzlePart<Input>>
}

export type Attempt = { name: string; optimal: boolean; run: () => Answer | Promise<Answer> }
export type Puzzle = {
    day: number
    title: string
    answerLabels: Record<Part, string>
    prepare: (part: Part, raw: string, dataset: Dataset) => Promise<Attempt[]>
}

export function definePuzzle<Input>({ day, title, parse, parts }: PuzzleDefinition<Input>): Puzzle {
    return {
        day,
        title,
        answerLabels: { 1: parts[1].answerLabel, 2: parts[2].answerLabel },
        async prepare(part, raw, dataset) {
            const input = await parse(raw)

            return parts[part].approaches.map(({ name, optimal = false, solve }) => ({
                name,
                optimal,
                run: () => solve(input, dataset),
            }))
        },
    }
}
