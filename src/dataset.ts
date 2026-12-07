import path from 'node:path'

import * as dayOne from './day-1/index.ts'
import * as dayTwo from './day-2/index.ts'

export type Dataset = 'sample' | 'input'
export const datasetsRootPath = path.join(import.meta.dirname, '..', 'datasets')
type SolutionOutput = (string | number)[]
type GeneratorOutput = AsyncGenerator<SolutionOutput, SolutionOutput> | Generator<SolutionOutput, SolutionOutput>
type Resolver = {
    solve: (data: string, optimal?: boolean, dataset?: Dataset) => GeneratorOutput
}
export type ResolverMetadata = { dataset?: string; day: number; resolver: Resolver }

export const resolvers: { [key in Dataset]: ResolverMetadata[] } = {
    sample: [
        { resolver: dayOne, day: 1 },
        { resolver: dayTwo, day: 2 },
    ],
    input: [
        { resolver: dayOne, day: 1 },
        { resolver: dayTwo, day: 2 },
    ],
}
