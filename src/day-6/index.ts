import type { Dataset } from '../dataset.ts'

import { partOneBFSFourCorners } from './bfs-4/part-one.ts'
import { partTwoBFSFourCorners } from './bfs-4/part-two.ts'
import { partOneBFSTwoCorners } from './bfs-optimized/part-one.ts'
import { partTwoBFSTwoCorners } from './bfs-optimized/part-two.ts'
import { daySixPartTwoParams } from './params.ts'

function parse(input: string): Map<number, number[]> {
    const connectionsRaw = input.toString().trimEnd().split(/\r?\n/)
    let connections = new Map<number, number[]>()

    // Build a war connections table; reciprocal connections aren't considered
    for (const connection of connectionsRaw) {
        const matches = connection.match(/^(?<light>\d+)-(?<lights>\d+[,\d+]*)$/)

        if (!matches?.groups) {
            console.log(matches)
            throw new Error(`Invalid line: ${connection}`)
        }

        const { light, lights } = matches.groups

        if (!light?.length || !lights?.length) {
            throw new Error(`Invalid format for light connections: ${connection}`)
        }

        connections.set(
            Number(light),
            lights.split(',').map((lightRaw) => Number(lightRaw)),
        )
    }

    return connections
}

function* solve(input: string, optimal: boolean = false, dataset?: Dataset): Generator<(string | number)[]> {
    const connections = parse(input)
    dataset = dataset || 'sample'

    if (!optimal) {
        yield ['Day 6: Obscured Airfield - Part 1 (BFS - 4 corners)', 'Square middle', partOneBFSFourCorners(connections)]
    }

    yield ['Day 6: Obscured Airfield - Part 1 (BFS - 2 corners, optimized)', 'Square middle', partOneBFSTwoCorners(connections)]

    if (!optimal) {
        yield [
            'Day 6: Obscured Airfield - Part 2 (BFS - 4 corners)',
            `Coordinates for light '${daySixPartTwoParams[dataset].targetLight}'`,
            partTwoBFSFourCorners(connections, daySixPartTwoParams[dataset]).join(','),
        ]
    }

    return [
        'Day 6: Obscured Airfield - Part 2 (BFS - 2 corners, optimized)',
        `Coordinates for light '${daySixPartTwoParams[dataset].targetLight}'`,
        partTwoBFSTwoCorners(connections, daySixPartTwoParams[dataset]).join(','),
    ]
}

export { parse, solve }
