type Node = { type: 'at'; x: number; y: number } | { type: 'from'; source: string; dx: number; dy: number } | { type: 'between'; left: string; right: string }
type Coords = { x: number; y: number }
const targetLocation = 'SHOVEL'

/*
 * Method: Iterative post-order DFS over DAG
 */
export function partOneDFS(lines: string[]): [number, number] {
    if (!lines?.length) {
        throw new Error('No locations provided')
    }

    /*
     * Build the DAG - this is technically flawed since an entry "can" appear multiple times in the input.
     * The datasets work though even with this method - check part 2 for the better approach
     */
    const adjacency = new Map<string, Node>()

    for (const line of lines) {
        const [nodeLabel, node] = parseLocation(line)

        adjacency.set(nodeLabel, node)
    }

    /*
     * Iterative post-order DFS over DAG
     * Input data looks safe, but technically it isn't guaranteed by the description to be a DAG
     */
    const results = new Map<string, Coords>()
    const stack: string[] = [targetLocation]

    while (stack.length) {
        const entry = stack[stack.length - 1]!
        const node = adjacency.get(entry)!

        if (!node) {
            throw new Error(`Unknown location: ${entry}`)
        }

        if (results.has(entry)) {
            stack.pop()

            continue
        }

        switch (node.type) {
            case 'at':
                results.set(entry, { x: node.x, y: node.y })

                break
            case 'between':
                const left = results.get(node.left)
                const right = results.get(node.right)

                if (!left) {
                    stack.push(node.left)
                    continue
                }
                if (!right) {
                    stack.push(node.right)
                    continue
                }

                results.set(entry, {
                    x: (left.x + right.x) / 2,
                    y: (left.y + right.y) / 2,
                })
                break
            case 'from':
                const source = results.get(node.source)

                if (!source) {
                    stack.push(node.source)
                    continue
                }

                results.set(entry, {
                    x: source.x + node.dx,
                    y: source.y + node.dy,
                })
                break
            default:
                throw new Error(`Unrecognized node type`)
        }

        stack.pop()
    }

    if (!results.has(targetLocation)) {
        throw new Error(`Failed to find coordinates for ${targetLocation}`)
    }

    const result = results.get(targetLocation)!

    return [result.x, result.y]
}

/*
 * Helper method that uses regex to build one of the 3 types of Nodes
 */
function parseLocation(locationRaw: string): [string, Node] {
    // Tests the case: "B is at 12802,18167"
    let parts = locationRaw.match(/^(?<label>.+) is at (?<x>\d+),(?<y>\d+)$/)

    if (parts?.groups) {
        const { label, x, y } = parts.groups

        return [label!, { type: 'at', x: Number(x), y: Number(y) }]
    }

    // Tests the case: "is between VTKT and JTD"
    parts = locationRaw.match(/^(?<label>[A-Z]+) is between (?<left>[A-Z]+) and (?<right>[A-Z]+)$/)

    if (parts?.groups) {
        const { label, left, right } = parts.groups

        if (!left || !right) {
            throw new Error(`No left and right nodes provided: ${locationRaw}`)
        }

        return [label!, { type: 'between', left, right }]
    }

    // Tests the case: "is +285,-118 from NH"
    parts = locationRaw.match(/^(?<label>[A-Z]+) is (?<dx>[+-]\d+),(?<dy>[+-]\d+) from (?<source>[A-Z]+)$/)

    if (parts?.groups) {
        const { label, dx, dy, source } = parts.groups

        if (!dx || !dy) {
            throw new Error(`No offset provided: ${locationRaw}`)
        }

        if (!source?.length) {
            throw new Error(`No source provided: ${locationRaw}`)
        }

        return [label!, { type: 'from', source, dx: Number(dx), dy: Number(dy) }]
    }

    throw new Error(`Invalid format for node: ${locationRaw}`)
}
