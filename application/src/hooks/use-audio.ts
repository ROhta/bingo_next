"use client"

import {useEffect, useRef} from "react"

type UseAudioReturn = {
	playDrumroll: (onEnded: () => void) => void
	stopDrumroll: () => void
	playCymbals: () => void
}

const play = (audio: HTMLAudioElement): void => {
	audio.currentTime = 0
	audio.play().catch(console.error)
}

export const useAudio = (): UseAudioReturn => {
	const audioRef = useRef<{drumroll: HTMLAudioElement; cymbals: HTMLAudioElement}>(null)

	useEffect(() => {
		const drumroll = new Audio("/drumroll.mp3")
		const cymbals = new Audio("/cymbals.mp3")
		audioRef.current = {drumroll, cymbals}
		return () => {
			drumroll.pause()
			cymbals.pause()
			audioRef.current = null
		}
	}, [])

	return {
		playDrumroll: onEnded => {
			if (!audioRef.current) return
			const {drumroll} = audioRef.current
			drumroll.onended = onEnded
			play(drumroll)
		},
		stopDrumroll: () => {
			if (!audioRef.current) return
			const {drumroll} = audioRef.current
			drumroll.pause()
			drumroll.currentTime = 0
		},
		playCymbals: () => {
			if (audioRef.current) play(audioRef.current.cymbals)
		},
	}
}
