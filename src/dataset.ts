export type Dataset = 'sample' | 'input'
export const datasetsRootPath = 'datasets/'
type SolutionOutput = (string | number)[]
type GeneratorOutput = AsyncGenerator<SolutionOutput, SolutionOutput> | Generator<SolutionOutput, SolutionOutput>
type Solution = {
    solve: (data: string, optimal?: boolean, dataset?: Dataset) => GeneratorOutput
}
export type SolutionMetadata = { dataset?: string; day: number; solution: Solution }

export const solutions: { [key in Dataset]: SolutionMetadata[] } = {
    sample: [],
    input: [],
}
