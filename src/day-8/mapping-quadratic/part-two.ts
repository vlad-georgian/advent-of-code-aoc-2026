import { partOneMappingAlgebra } from './part-one.ts'

const partTwoOffset = 100_000_000_000_000

/*
 * Backwards mapping using quadratic formula: O(K log log P)
 * K = password length; P = largest resolved position
 */
export function partTwoMappingAlgebra(seed: string, start = 60, length = 8): string {
    if (!seed?.length) {
        throw new Error('No locations provided')
    }

    start += partTwoOffset

    return partOneMappingAlgebra(seed, start, length)
}
