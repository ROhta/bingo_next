import {fmt, lint} from "@rohta/toolchain-config/vite"
import {defineConfig, type UserConfig} from "vite-plus"

// Storybook はこのファイルを自動で読み込むため、テスト用プラグイン（storybookTest）をここへ置かないこと。
const config: UserConfig = defineConfig({
	lint: {
		...lint,
		plugins: ["oxc", "typescript", "unicorn", "react", "nextjs", "import", "jsx-a11y", "vitest"],
		env: {
			...lint.env,
			browser: true,
			node: true,
		},
		ignorePatterns: [...lint.ignorePatterns, "src/components/ui/**", ".next/**", "storybook-static/**", "coverage/**", "next-env.d.ts"],
		rules: {
			...lint.rules,
			"typescript/consistent-type-imports": ["error", {prefer: "type-imports", fixStyle: "inline-type-imports"}],
			"typescript/no-misused-promises": ["error", {checksVoidReturn: {attributes: false}}],
			"typescript/no-unnecessary-type-assertion": "error",
			"typescript/no-unsafe-argument": "error",
			"typescript/no-unsafe-assignment": "error",
			"typescript/no-unsafe-call": "error",
			"typescript/no-unsafe-enum-comparison": "error",
			"typescript/no-unsafe-member-access": "error",
			"typescript/no-unsafe-return": "error",
			"typescript/only-throw-error": "error",
			"typescript/prefer-promise-reject-errors": "error",
			"typescript/require-await": "error",
			"typescript/restrict-plus-operands": "error",
			"typescript/unbound-method": "error",
			"react/rules-of-hooks": "error",
			"react/exhaustive-deps": "error",
		},
		overrides: [
			{
				files: ["src/__tests__/**/*.{ts,tsx}"],
				rules: {
					"typescript/no-unsafe-assignment": "off",
					"typescript/no-unsafe-member-access": "off",
					"vitest/require-mock-type-parameters": "off",
				},
			},
			{
				files: [".storybook/mocks/**/*.js"],
				rules: {
					"typescript/no-unsafe-assignment": "off",
				},
			},
		],
	},
	fmt: {
		...fmt,
		sortImports: {
			groups: ["builtin", "external", "internal", ["parent", "sibling", "index"], "type", "unknown"],
			internalPattern: ["@/", "~/"],
			newlinesBetween: true,
		},
		ignorePatterns: [...fmt.ignorePatterns, ".next/", "storybook-static/", "coverage/", "next-env.d.ts"],
	},
	staged: {
		"*.{ts,tsx,mjs,cjs}": ["vp lint --fix", "vp fmt"],
		"*.{html,css,json,md,yml,yaml}": "vp fmt",
	},
})

export default config
