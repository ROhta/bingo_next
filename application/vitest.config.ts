import path from "node:path"

import {storybookTest} from "@storybook/addon-vitest/vitest-plugin"
import {playwright} from "vite-plus/test/browser-playwright"
import {defineConfig, type Plugin, type ViteUserConfigExport} from "vite-plus/test/config"

// Storybook の Next.js プリセットが出す仮想モジュール `sb-original/*` を解決する
const storybookOriginalPlugin = (): Plugin => ({
	name: "storybook-original-resolver",
	resolveId(id) {
		return id.startsWith("sb-original/") ? `\0${id}` : null
	},
	load(id) {
		if (!id.startsWith("\0sb-original/")) return null
		const moduleName = id.replace("\0sb-original/", "").replaceAll("-", "_")
		return `export const ${moduleName} = {}; export default {};`
	},
})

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
