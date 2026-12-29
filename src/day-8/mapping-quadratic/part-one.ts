import { findSourcePosition } from '../shared.ts'

/*
 * Backwards mapping using quadratic formula: O(K log log P)
 * K = password length; P = largest resolved position
 */
export function partOneMappingAlgebra(seed: string, start = 60, length = 8): string {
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
 * Computes the step using the usual quadratic formula: O(1)
 * Notation: p -> position for which we need the step; l -> seed length; s -> step
 *
 * p = l + 1 + 2 + ... + s => p = l + (s * (s+1) / 2) => 2*(p-l) = s * (s+1) => s^2 + s - 2*(p-l) = 0
 *
 * quadratic formula for standard: "ax^2 + bx + c = 0" => x1,2= (-b +- sqrt(b ^ 2 - 4ac)) /2a
 * quadratic formula for current eq: s^2 + s - 2*(p-l) = 0 => s= (-1 + sqrt(1 - 4*1*(-2)*(p-l))) / 2
 *
 * Only positive steps are valid, so there is no need to compute both solutions
 */
function findStep(position: number, seedLength: number): number {
    let step = (-1 + Math.sqrt(1 + 8 * (position - seedLength))) / 2

    return Math.ceil(step)
}
