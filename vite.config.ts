import { defineConfig } from 'vite-plus'

export default defineConfig({
    staged: {
        '*': 'vp check --fix',
    },
    pack: {
        deps: {
            // tsdown <0.23 compatibility: resolve external dependency subpaths.
            // Remove to preserve subpath imports as written (the new default).
            // https://tsdown.dev/options/dependencies#deps-resolvedepsubpath
            resolveDepSubpath: true,
        },
        dts: {
            generator: 'tsgo',
        },
        exports: true,
    },
    lint: {
        options: {
            typeAware: true,
            typeCheck: true,
        },
    },
    fmt: {
        printWidth: 160,
        tabWidth: 4,
        singleQuote: true,
        semi: false,
        sortPackageJson: {
            sortScripts: true,
        },
        endOfLine: 'lf',
        sortImports: {
            groups: [
                'type-import',
                ['value-builtin', 'value-external'],
                'type-internal',
                'value-internal',
                ['type-parent', 'type-sibling', 'type-index'],
                ['value-parent', 'value-sibling', 'value-index'],
                'unknown',
            ],
        },
    },
})
