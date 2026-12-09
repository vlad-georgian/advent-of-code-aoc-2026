import { partOneBrute } from './part-one.ts'

export function partTwoBrute(barcodes: string[]): number {
    if (!barcodes?.length) {
        throw new Error('No program provided')
    }

    return partOneBrute([barcodes.join('')])
}
