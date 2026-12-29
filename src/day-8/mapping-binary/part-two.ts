import { partOneMappingBinarySearch } from './part-one.ts'

const partTwoOffset = 100_000_000_000_000

/*
 * Backwards mapping using binary search: O(K log log P)
 * K = password length; P = largest resolved position
 */
export function partTwoMappingBinarySearch(seed: string, start = 60, length = 8): string {
    if (!seed?.length) {
        throw new Error('No locations provided')
    }

    start += partTwoOffset

    return partOneMappingBinarySearch(seed, start, length)
}
