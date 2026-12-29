import fs from 'node:fs/promises'
import path from 'node:path'

import type { Dataset, Part } from './puzzle.ts'

export const datasetsRootPath = path.join(import.meta.dirname, '..', 'datasets')

// Prefers a part specific file (eg: "sample-part1.txt"), falls back to the shared one (eg: "sample.txt")
export async function readDataset(day: number, dataset: Dataset, part?: Part): Promise<string> {
    const dayPath = path.join(datasetsRootPath, `day-${day}`)

    try {
        const fileName = `${dataset}${part ? '-part' + part : ''}.txt`
        return await fs.readFile(path.join(dayPath, fileName), 'utf8')
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
            throw error
        }
    }

    return fs.readFile(path.join(dayPath, `${dataset}.txt`), 'utf8')
}
