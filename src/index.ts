import type { Dataset, Part } from './puzzle.ts'

import { readDataset } from './dataset.ts'
import { puzzles } from './registry.ts'

type SolutionFilters = {
    days?: number[]
    optimal: boolean
}
const optimalArgKeyword = 'optimal'

async function initialize() {
    const args = process.argv.splice(2)
    const filterArgIndex = args.findIndex((arg) => arg.startsWith('--filter'))

    let requestedFilters: string[] = []

    // If someone uses "--filter" with actual values, then store them
    if (filterArgIndex !== -1) {
        const filterParts = args[filterArgIndex]!.split('=')
        let rawFilterValue: string | undefined

        // Format : --filter=2,3,4
        if (filterParts.length > 1) {
            rawFilterValue = filterParts[1]
        }
        // Format : --filter 2,3,4
        else if (filterArgIndex !== args.length - 1) {
            rawFilterValue = args[filterArgIndex + 1]!
        } else {
            throw new Error('Invalid filter parameters. Usage: "--filter=1,2,3" or "--filter 1,2,3"')
        }

        requestedFilters = rawFilterValue!.split(',')
    }

    return await solveDatasets(requestedFilters)
}

async function solveDatasets(filters?: string[]) {
    const separator = Array.from({ length: 80 }).fill('-').join('')
    const filtersProcessed = processFilters(filters)

    performance.mark('all')

    console.info('==Sample dataset:==\r\n')
    await solve('sample', filtersProcessed)
    console.info(`\r\n${separator}`)

    console.info('==Input dataset:==\r\n')
    await solve('input', filtersProcessed)
    console.info(`\r\n${separator}`)

    const deltaAll = performance.measure('set', 'all')
    console.info(`\r\nTime(total): ${deltaAll.duration.toFixed(2)}ms`)
}

function processFilters(filtersRaw?: string[]): SolutionFilters {
    const filters: SolutionFilters = {
        days: Array.from({ length: 12 }).map((_, index) => index + 1),
        optimal: false,
    }

    if (!filtersRaw?.length) {
        return filters
    }

    const optimalKeywordIndex = filtersRaw.indexOf(optimalArgKeyword)
    let daysRaw = filtersRaw

    // Filter: "optimal"
    if (optimalKeywordIndex !== -1) {
        filters.optimal = true
    }

    // Filter: days as numbers
    daysRaw = filtersRaw.filter((_item, index) => index !== optimalKeywordIndex)
    const daysProcessed = daysRaw.map(Number)

    // If no days were specified in the filter, then the user wants to see all the days
    if (daysProcessed.length) {
        filters.days = daysProcessed
    }

    return filters
}

async function solve(dataset: Dataset, filters: SolutionFilters) {
    const parts: Part[] = [1, 2]

    performance.mark(dataset)

    for (const puzzle of puzzles.filter(({ day }) => filters.days!.includes(day))) {
        for (const part of parts) {
            performance.mark('parse-start')
            const raw = await readDataset(puzzle.day, dataset, part)
            let attempts = await puzzle.prepare(part, raw, dataset)
            const { duration } = performance.measure('parse', 'parse-start')
            console.info(`Day ${puzzle.day}: ${puzzle.title} - Parse in ${duration.toFixed(2)}ms`)

            if (filters.optimal && attempts.some(({ optimal }) => optimal)) {
                attempts = attempts.filter(({ optimal }) => optimal)
            }

            for (const { name, run } of attempts) {
                performance.mark('attempt-start')
                const answer = await run()
                const { duration } = performance.measure('attempt', 'attempt-start')

                console.info(
                    `Day ${puzzle.day}: ${puzzle.title} - Part ${part} (${name}) -> ${puzzle.answerLabels[part]}: ${[answer].flat().join(',')} in ${duration.toFixed(2)}ms`,
                )
            }
        }
    }

    const deltaSet = performance.measure('dataset', dataset)

    console.info(`Time(with input processing): ${deltaSet.duration.toFixed(2)}ms`)
}

await initialize()
