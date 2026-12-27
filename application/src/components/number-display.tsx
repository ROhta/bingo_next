import type {JSX} from "react"

export const NumberDisplay = ({number}: {number: string}): JSX.Element => (
	<div className="flex">
		<div className="font-bold text-[55vmin]">{number}</div>
	</div>
)
