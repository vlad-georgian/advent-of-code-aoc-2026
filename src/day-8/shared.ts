export function findSourcePosition(position: number, step: number, seedLength: number): number {
    const positionStepEnd = getLengthByStep(step, seedLength)
    const positionOffset = positionStepEnd - position

    position = step + positionOffset

    return position
}

// length(n) = seed + 1 + 2 + .. + n = seed + (n*n-1) / 2
export function getLengthByStep(step: number, seedLength: number): number {
    return seedLength + (step * (step + 1)) / 2
}
