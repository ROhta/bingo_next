"use client"

import {useRef, useState} from "react"

import {useAudio} from "@/hooks/use-audio"

type UseBingoReturn = {
	currentNumber: string
	selectedNumbers: string[]
	isRunning: boolean
	startRotation: () => void
	reset: () => void
}

const generateNumber = (): string => String(Math.floor(Math.random() * 76)).padStart(2, "0")

export const useBingo = (): UseBingoReturn => {
	const [currentNumber, setCurrentNumber] = useState("00")
	const [selectedNumbers, setSelectedNumbers] = useState<string[]>([])
	const [isRunning, setIsRunning] = useState(false)
	const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined)
	const {playDrumroll, stopDrumroll, playCymbals} = useAudio()

	const stopRotation = (): void => {
		clearInterval(intervalRef.current)
		stopDrumroll()
		setIsRunning(false)
	}

	const drawNumber = (): void => {
		stopRotation()
		let newNumber
		do {
			newNumber = generateNumber()
		} while (selectedNumbers.includes(newNumber))

		playCymbals()
		setSelectedNumbers(prev => [...prev, newNumber])
		setCurrentNumber(newNumber)
	}

	const startRotation = (): void => {
		if (isRunning) {
			drawNumber()
			return
		}
		if (selectedNumbers.length >= 76) return

		setIsRunning(true)
		playDrumroll(drawNumber)
		intervalRef.current = setInterval(() => setCurrentNumber(generateNumber()), 50)
	}

	const reset = (): void => {
		if (!window.confirm("Do you really want to reset?")) return
		stopRotation()
		setCurrentNumber("00")
		setSelectedNumbers([])
	}

	return {currentNumber, selectedNumbers, isRunning, startRotation, reset}
}
