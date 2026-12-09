export function partOneBrute(barcodes: string[]): number {
    if (!barcodes?.length) {
        throw new Error('No program provided')
    }

    let instructionsCount = 0

    for (const barcode of barcodes) {
        let instructionLength = 1

        for (instructionLength; instructionLength < barcode.length; instructionLength++) {
            const slots: Map<number, string> = new Map()
            let valid = true

            for (let i = 0; i < barcode.length; i++) {
                if (barcode[i] === '?') {
                    continue
                }

                const current = slots.get(i % instructionLength)

                if (!current) {
                    slots.set(i % instructionLength, barcode[i]!)
                    continue
                }

                if (current !== barcode[i]) {
                    valid = false
                    break
                }
            }

            if (valid) {
                break
            }
        }

        instructionsCount += instructionLength
    }

    return instructionsCount
}
