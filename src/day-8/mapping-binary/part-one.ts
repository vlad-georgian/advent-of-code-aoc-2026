import { findSourcePosition, getLengthByStep } from '../shared.ts'

/*
 * Backwards mapping using binary search: O(K log log P)
 * K = password length; P = largest resolved position
 */
export function partOneMappingBinarySearch(seed: string, start = 60, length = 8): string {
    if (!seed?.length) {
        throw new Error('No locations provided')
    }

    let password = ''

    for (let offset = 0; offset < length; offset++) {
        let position = start + offset

        while (position > seed.length) {
            const step = findStep(position, seed.length)
            const sourcePosition = findSourcePosition(position, step, seed.length)

            position = sourcePosition
        }

        password += seed[position - 1]
    }

    return password
}

/*
 * Computes the step using binary search over an ever-increasing string: O(log n)
 * Basically finds the first step for which the generated length includes the position
 */
function findStep(position: number, seedLength: number): number {
    let left = 1
    let right = position - seedLength

    while (left !== right) {
        let middle = left + Math.floor((right - left) / 2)
        let length = getLengthByStep(middle, seedLength)

        if (length < position) {
            left = middle + 1
        } else {
            right = middle
        }
    }

    return left
}
