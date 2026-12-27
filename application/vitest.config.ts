import path from "node:path"

import {storybookTest} from "@storybook/addon-vitest/vitest-plugin"
import {playwright} from "vite-plus/test/browser-playwright"
import {defineConfig, type Plugin, type ViteUserConfigExport} from "vite-plus/test/config"

// Vite plugin to resolve `sb-original/*` virtual modules emitted by Storybook's Next.js preset.
// `next/font/*` は resolve.alias で `.storybook/mocks/next-font.js` に解決されるため、ここでは扱わない。
const storybookOriginalPlugin = (): Plugin => ({
	name: "storybook-original-resolver",
	resolveId(id) {
		if (id.startsWith("sb-original/")) {
			return `\0${id}`
		}
		return null
	},
	load(id) {
		if (id.startsWith("\0sb-original/")) {
			const moduleName = id.slice(1).replace("sb-original/", "")
			return `export const ${moduleName.replaceAll("-", "_")} = {}; export default {};`
		}
		return null
	},
})

// More info at: https://storybook.js.org/docs/writing-tests/test-addon
const config: ViteUserConfigExport = defineConfig(async () => {
	const storybookPlugins = await storybookTest({
		configDir: path.join(import.meta.dirname, ".storybook"),
		tags: {
			exclude: ["skip"],
		},
	})

	return {
		plugins: [...storybookPlugins, storybookOriginalPlugin()],
		resolve: {
			alias: {
				"@": path.resolve(import.meta.dirname, "./src"),
				"next/font/google": path.resolve(import.meta.dirname, ".storybook/mocks/next-font.js"),
				"next/font/local": path.resolve(import.meta.dirname, ".storybook/mocks/next-font.js"),
			},
		},
		define: {
			"process.env.NODE_ENV": JSON.stringify("test"),
			"process.env.__NEXT_ROUTER_BASEPATH": JSON.stringify(""),
			"process.env.__NEXT_I18N_SUPPORT": JSON.stringify(false),
			"process.env.__NEXT_TRAILING_SLASH": JSON.stringify(false),
			"process.env.__NEXT_NEW_LINK_BEHAVIOR": JSON.stringify(true),
		},
		test: {
			name: "storybook",
			environment: "jsdom",
			browser: {
				enabled: true,
				headless: true,
				instances: [
					{
						browser: "chromium" as const,
						viewport: {
							width: 1280,
							height: 720,
						},
					},
				],
				provider: playwright(),
			},
		},
	}
})

export default config
