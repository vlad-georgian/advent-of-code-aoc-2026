# Advent of Code 2026 - Typescript

Check the challenges for each day [here](https://adventofcode.com/2026) and copy over you own input data if needed.

Each day is resolved in a separate directory with its own set of tests and input data. For some parts multiple solutions have been included. Usage of magic/hidden loops is kept to a minimum.

No external or runtime specific imports are used. Project can run in your preferred JS runtime. Check [gotchas and known issues](#gotchas-and-known-issues) below.

## Running the solutions

To run each solution for both the sample and provided input data, with metrics

```
vp run start
```

Alternatively you can use the runtime specific variants:

```
bun run --bun start
npm run start
```

The `--filter` parameter can narrow down the solutions:

- specific days: `bun start:bun -- --filter=7,8,9`
- only optimal solutions: `bun start -- --filter=optimal`
- both: `npm run start:node -- --filter=6,10,optimal`

## Test the solutions

Testing is done using `vitest`.
To check all solutions against the expected answers run

```
bun run test
node test
```

## Gotchas and Known Issues

None so far
