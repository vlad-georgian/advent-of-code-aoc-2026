import { definePuzzle } from '../puzzle.ts'
import { partOneBFSFourCorners } from './bfs-4/part-one.ts'
import { partTwoBFSFourCorners } from './bfs-4/part-two.ts'
import { partOneBFSTwoCorners } from './bfs-optimized/part-one.ts'
import { partTwoBFSTwoCorners } from './bfs-optimized/part-two.ts'
import { daySixPartTwoParams } from './params.ts'

export function parse(input: string): Map<number, number[]> {
    const connectionsRaw = input.toString().trimEnd().split(/\r?\n/)
    let connections = new Map<number, number[]>()

    // Build a war connections table; reciprocal connections aren't considered
    for (const connection of connectionsRaw) {
        const matches = connection.match(/^(?<light>\d+)-(?<lights>\d+[,\d+]*)$/)

        if (!matches?.groups) {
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

export default definePuzzle({
    day: 6,
    title: 'Obscured Airfield',
    parse,
    parts: {
        1: {
            answerLabel: 'Square middle',
            approaches: [
                { name: 'BFS - 4 corners', solve: partOneBFSFourCorners },
                { name: 'BFS - 2 corners, optimized', optimal: true, solve: partOneBFSTwoCorners },
            ],
        },
        2: {
            answerLabel: 'Target light coordinates',
            approaches: [
                { name: 'BFS - 4 corners', solve: (connections, dataset) => partTwoBFSFourCorners(connections, daySixPartTwoParams[dataset]) },
                {
                    name: 'BFS - 2 corners, optimized',
                    optimal: true,
                    solve: (connections, dataset) => partTwoBFSTwoCorners(connections, daySixPartTwoParams[dataset]),
                },
            ],
        },
    },
})
