import {defineConfig, type UserConfig} from "vite-plus"

// lint / fmt / staged の設定を集約する。アプリのビルドは next build、テスト設定は vitest.config.ts が担う。
// Storybook はこのファイルを自動で読み込むため、テスト用プラグイン（storybookTest）をここへ置かないこと。
const config: UserConfig = defineConfig({
	lint: {
		plugins: ["oxc", "typescript", "unicorn", "react", "nextjs", "import", "jsx-a11y", "vitest"],
		categories: {
			correctness: "error",
		},
		env: {
			builtin: true,
			browser: true,
			node: true,
		},
		ignorePatterns: ["src/components/ui/**", ".next/**", "storybook-static/**", "coverage/**", "next-env.d.ts"],
		rules: {
			// 旧 typescript-eslint recommendedTypeChecked 相当のうち correctness カテゴリに含まれないもの
			"no-empty": "error",
			"no-fallthrough": "error",
			"no-var": "error",
			"prefer-const": "error",
			"prefer-rest-params": "error",
			"prefer-spread": "error",
			"typescript/ban-ts-comment": "error",
			"typescript/consistent-type-imports": ["error", {prefer: "type-imports", fixStyle: "inline-type-imports"}],
			"typescript/no-empty-object-type": "error",
			"typescript/no-explicit-any": "error",
			"typescript/no-misused-promises": ["error", {checksVoidReturn: {attributes: false}}],
			"typescript/no-namespace": "error",
			"typescript/no-require-imports": "error",
			"typescript/no-unnecessary-type-assertion": "error",
			"typescript/no-unnecessary-type-constraint": "error",
			"typescript/no-unsafe-argument": "error",
			"typescript/no-unsafe-assignment": "error",
			"typescript/no-unsafe-call": "error",
			"typescript/no-unsafe-enum-comparison": "error",
			"typescript/no-unsafe-function-type": "error",
			"typescript/no-unsafe-member-access": "error",
			"typescript/no-unsafe-return": "error",
			"typescript/only-throw-error": "error",
			"typescript/prefer-promise-reject-errors": "error",
			"typescript/require-await": "error",
			"typescript/restrict-plus-operands": "error",
			"typescript/unbound-method": "error",
			"react/rules-of-hooks": "error",
			"react/exhaustive-deps": "error",
			"vite-plus/prefer-vite-plus-imports": "error",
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
				// 型の付かない JS のモックのため、型情報に基づく any 検査の対象外とする
				files: [".storybook/mocks/**/*.js"],
				rules: {
					"typescript/no-unsafe-assignment": "off",
				},
			},
		],
		options: {
			typeAware: true,
			typeCheck: true,
		},
		jsPlugins: [{name: "vite-plus", specifier: "vite-plus/oxlint-plugin"}],
	},
	fmt: {
		printWidth: 320, // Oxfmt の上限。旧 Prettier 設定 1000（実質折り返しなし）の代替
		tabWidth: 2,
		useTabs: true,
		semi: false,
		singleQuote: false,
		quoteProps: "as-needed",
		trailingComma: "all",
		bracketSpacing: false,
		bracketSameLine: false,
		arrowParens: "avoid",
		proseWrap: "always",
		htmlWhitespaceSensitivity: "css",
		singleAttributePerLine: false,
		embeddedLanguageFormatting: "auto",
		objectWrap: "preserve",
		experimentalOperatorPosition: "end",
		endOfLine: "lf",
		sortPackageJson: false,
		// 旧 eslint-plugin-perfectionist の sort-imports 設定を引き継ぐ
		sortImports: {
			groups: ["builtin", "external", "internal", ["parent", "sibling", "index"], "type", "unknown"],
			internalPattern: ["@/", "~/"],
			newlinesBetween: true,
		},
		ignorePatterns: [".next/", "storybook-static/", "coverage/", "next-env.d.ts", "pnpm-lock.yaml", "**/AGENTS.md", "**/CLAUDE.md"],
	},
	staged: {
		"*.{ts,tsx,mjs,cjs}": ["vp lint --fix", "vp fmt"],
		"*.{html,css,json,md,yml,yaml}": "vp fmt",
	},
})

export default config
