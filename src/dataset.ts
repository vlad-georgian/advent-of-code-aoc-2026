import path from 'node:path'

import * as dayOne from './day-1/index.ts'
import * as dayTwo from './day-2/index.ts'
import * as dayThree from './day-3/index.ts'
import * as dayFour from './day-4/index.ts'
import * as dayFive from './day-5/index.ts'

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
        { resolver: dayThree, day: 3 },
        { resolver: dayFour, day: 4 },
        { resolver: dayFive, day: 5 },
    ],
    input: [
        { resolver: dayOne, day: 1 },
        { resolver: dayTwo, day: 2 },
        { resolver: dayThree, day: 3 },
        { resolver: dayFour, day: 4 },
        { resolver: dayFive, day: 5 },
    ],
}
