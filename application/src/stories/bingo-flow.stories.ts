import {expect, spyOn, userEvent, waitFor, within} from "storybook/test"

import Home from "@/app/page"

import type {Meta, StoryObj} from "@storybook/nextjs-vite"

const meta: Meta<typeof Home> = {
	title: "UX/Bingo Flow",
	component: Home,
	parameters: {
		layout: "fullscreen",
		// 抽選結果が毎回変わるため、スナップショットは比較できない
		chromatic: {disableSnapshot: true},
	},
	tags: ["!autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

type Flow = {
	press: (name: string) => Promise<void>
	findButton: (name: string) => Promise<HTMLElement>
	expectHits: (count: number) => Promise<void>
}

const setup = (canvasElement: HTMLElement): Flow => {
	const canvas = within(canvasElement)
	const hitNumbers = within(canvas.getByRole("heading", {name: "Hit Numbers"}).parentElement!)
	const findButton = (name: string): Promise<HTMLElement> => canvas.findByRole("button", {name})
	return {
		findButton,
		press: async name => userEvent.click(await findButton(name)),
		expectHits: count => waitFor(() => expect(hitNumbers.queryAllByText(/^\d{2}$/)).toHaveLength(count)),
	}
}

export const DrawNumber: Story = {
	play: async ({canvasElement}) => {
		const {press, findButton, expectHits} = setup(canvasElement)
		await expectHits(0)
		await press("START")
		await press("STOP")
		await expectHits(1)
		await findButton("START")
	},
}

export const Reset: Story = {
	play: async ({canvasElement}) => {
		const {press, expectHits} = setup(canvasElement)
		using confirmSpy = spyOn(window, "confirm").mockReturnValue(true)
		for (const name of ["START", "STOP", "START", "STOP"]) await press(name)
		await expectHits(2)

		await press("RESET")
		await expect(confirmSpy).toHaveBeenCalledOnce()
		await expectHits(0)
	},
}

export const AutoDraw: Story = {
	play: async ({canvasElement}) => {
		const {press, findButton, expectHits} = setup(canvasElement)
		await expectHits(0)

		// 実際の音声は長いため、再生の直後に鳴り終わったことにする
		using _playSpy = spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
			setTimeout(() => this.dispatchEvent(new Event("ended")), 100)
			return Promise.resolve()
		})
		await press("START")
		await findButton("STOP")
		await expectHits(1)
		await findButton("START")
	},
}
