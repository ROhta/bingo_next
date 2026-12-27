import {renderHook, act} from "@testing-library/react"
import {describe, it, expect, vi, beforeEach, afterEach} from "vite-plus/test"

import {useBingo} from "@/hooks/use-bingo"

vi.mock("@/hooks/use-audio", () => ({
	useAudio: () => ({
		playDrumroll: vi.fn((callback: () => void) => callback()),
		stopDrumroll: vi.fn(),
		playCymbals: vi.fn(),
	}),
}))

describe("useBingo", () => {
	beforeEach(() => {
		vi.spyOn(Math, "random").mockReturnValue(0.5)
		vi.spyOn(window, "confirm").mockReturnValue(true)
		vi.spyOn(globalThis, "setInterval").mockReturnValue(123 as unknown as NodeJS.Timeout)
		vi.spyOn(globalThis, "clearInterval").mockImplementation(vi.fn())
	})

	afterEach(() => {
		vi.restoreAllMocks()
	})

	it("抽選した番号を2桁の文字列で返す", () => {
		const {result} = renderHook(() => useBingo())

		act(() => result.current.startRotation())

		// 0.5 * 76 = 38
		expect(result.current.currentNumber).toBe("38")
		expect(result.current.selectedNumbers).toEqual(["38"])
		expect(setInterval).toHaveBeenCalled()
	})

	it("確認ダイアログで OK を選ぶと、状態をリセットする", () => {
		const {result} = renderHook(() => useBingo())

		act(() => result.current.startRotation())
		act(() => result.current.reset())

		expect(result.current.currentNumber).toBe("00")
		expect(result.current.selectedNumbers).toEqual([])
		expect(result.current.isRunning).toBe(false)
	})
})
