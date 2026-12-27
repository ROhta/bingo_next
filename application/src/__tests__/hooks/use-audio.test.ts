import {renderHook} from "@testing-library/react"
import {describe, it, expect, vi, beforeEach, afterEach} from "vite-plus/test"

import {useAudio} from "@/hooks/use-audio"

class AudioMock {
	currentTime = 0
	onended: (() => void) | null = null
	pause = vi.fn()
	play = vi.fn().mockResolvedValue(undefined)
}

describe("useAudio hook", () => {
	const originalAudio = globalThis.Audio
	let audioInstances: AudioMock[] = []

	beforeEach(() => {
		audioInstances = []
		globalThis.Audio = vi.fn().mockImplementation(function () {
			const instance = new AudioMock()
			audioInstances.push(instance)
			return instance
		})
	})

	afterEach(() => {
		globalThis.Audio = originalAudio
	})

	it("should initialize audio elements", () => {
		renderHook(() => useAudio())

		expect(globalThis.Audio).toHaveBeenCalledTimes(2)
		expect(globalThis.Audio).toHaveBeenCalledWith("/drumroll.mp3")
		expect(globalThis.Audio).toHaveBeenCalledWith("/cymbals.mp3")
	})

	it("playDrumroll should play drumroll audio and set onended callback", () => {
		const {result} = renderHook(() => useAudio())
		const onEnded = vi.fn()

		result.current.playDrumroll(onEnded)

		const drumroll = audioInstances[0]!
		expect(drumroll.currentTime).toBe(0)
		expect(drumroll.onended).toBe(onEnded)
		expect(drumroll.play).toHaveBeenCalled()
	})

	it("stopDrumroll should pause drumroll audio and reset currentTime", () => {
		const {result} = renderHook(() => useAudio())

		result.current.stopDrumroll()

		const drumroll = audioInstances[0]!
		expect(drumroll.pause).toHaveBeenCalled()
		expect(drumroll.currentTime).toBe(0)
	})

	it("playCymbals should play cymbals audio", () => {
		const {result} = renderHook(() => useAudio())

		result.current.playCymbals()

		const cymbals = audioInstances[1]!
		expect(cymbals.currentTime).toBe(0)
		expect(cymbals.play).toHaveBeenCalled()
	})

	it("should cleanup audio elements on unmount", () => {
		renderHook(() => useAudio()).unmount()

		for (const audio of audioInstances) expect(audio.pause).toHaveBeenCalled()
	})
})
