type Coords = { x: number; y: number }
type Equation = {
    coefficients: Map<string, number>
    coords: Coords
}
const solutionVariable = 'X'

/*
 * Method: Gaussian elimination
 */
export function partTwoGauss(lines: string[]): [number, number] {
    if (!lines?.length) {
        throw new Error('No locations provided')
    }

    /*
     * Builds the equations - the datasets can contain multiple references for a location
     */
    const equations = new Set<Equation>()

    for (const line of lines) {
        equations.add(getEquationForLocation(line))
    }

    let result: Coords | undefined

    // Gaussian elimination
    while (!result) {
        // Check if a solution was already found or if the dataset is pre-resolved
        result = findResolvedVariableInEquations(equations, solutionVariable)

        if (result) {
            break
        }

        // Find an equation to use as pivot
        let pivot = equations.values().next().value

        if (!pivot) {
            throw new Error('Failed to find a solution for the given locations')
        }

        /*
         * Since the order (in which variables are reduced) doesn't matter,
         * the chosen variable can be the first one in the list, provided
         * that it isn't "X",
         * The last equation remaining should be the one containing just "X"
         */
        const [pivotLabel, pivotCoefficient] = Array.from(pivot.coefficients).find((coefficient) => coefficient[0] !== solutionVariable)!

        // Find all equations containing the reduced variable
        const targets = findEquationsForVariable(equations, pivotLabel, pivot)

        // Eliminate the reduced variable by subtracting the pivot equation from the others
        for (let target of targets) {
            const targetCoefficient = target.coefficients.get(pivotLabel)!
            const factor = targetCoefficient / pivotCoefficient

            for (const [label, coefficient] of pivot.coefficients) {
                const current = target.coefficients.get(label) ?? 0
                const newCoefficient = current - factor * coefficient

                if (newCoefficient === 0) {
                    target.coefficients.delete(label)
                } else {
                    target.coefficients.set(label, newCoefficient)
                }
            }

            target.coords.x -= factor * pivot.coords.x
            target.coords.y -= factor * pivot.coords.y

            // Eliminate potentially empty equations
            if (!target.coefficients.size) {
                equations.delete(target)
            }
        }

        // Remove the pivot equation
        equations.delete(pivot)
    }

    return [result.x, result.y]
}

function findEquationsForVariable(equations: Set<Equation>, variable: string, exclude: Equation): Equation[] {
    const rows: Equation[] = []

    for (const equation of equations) {
        if (!equation.coefficients.has(variable) || equation === exclude) {
            continue
        }

        rows.push(equation)
    }

    return rows
}

function findResolvedVariableInEquations(equations: Set<Equation>, variable: string): Coords | undefined {
    let result: Coords | undefined
    for (const equation of equations) {
        if (equation.coefficients.size !== 1 || !equation.coefficients.has(variable)) {
            continue
        }

        const coefficient = equation.coefficients.get(variable)!
        result = {
            x: equation.coords.x / coefficient,
            y: equation.coords.y / coefficient,
        }

        break
    }

    return result
}

/*
 * Parses each location and build an equation for it
 * "A is at 10,20" => A = (10, 20)
 * "B is +5,-3 from A" => B − A = (5, −3)
 * "C is between A and B" => 2C − A − B = (0, 0)
 */
function getEquationForLocation(locationRaw: string): Equation {
    // Tests the case: "A is at 10,20"
    let parts = locationRaw.match(/^(?<label>.+) is at (?<x>\d+),(?<y>\d+)$/)

    if (parts?.groups) {
        const { label, x, y } = parts.groups

        return { coefficients: new Map([[label!, 1]]), coords: { x: Number(x), y: Number(y) } }
    }

    // Tests the case: "B is +5,-3 from A"
    parts = locationRaw.match(/^(?<label>[A-Z]+) is between (?<left>[A-Z]+) and (?<right>[A-Z]+)$/)

    if (parts?.groups) {
        const { label, left, right } = parts.groups

        if (!left || !right) {
            throw new Error(`No left and right nodes provided: ${locationRaw}`)
        }

        return {
            coefficients: new Map([
                [label!, 2],
                [left, -1],
                [right, -1],
            ]),
            coords: { x: 0, y: 0 },
        }
    }

    // Tests the case: "B is +5,-3 from A"
    parts = locationRaw.match(/^(?<label>[A-Z]+) is (?<dx>[+-]\d+),(?<dy>[+-]\d+) from (?<source>[A-Z]+)$/)

    if (parts?.groups) {
        const { label, dx, dy, source } = parts.groups

        if (!dx || !dy) {
            throw new Error(`No offset provided: ${locationRaw}`)
        }

        if (!source?.length) {
            throw new Error(`No source provided: ${locationRaw}`)
        }

        return {
            coefficients: new Map([
                [label!, 1],
                [source, -1],
            ]),
            coords: { x: Number(dx), y: Number(dy) },
        }
    }

    throw new Error(`Invalid format for node: ${locationRaw}`)
}
