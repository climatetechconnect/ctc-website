type Props = {
	className?: string;
};

export const Mailbox = ({ className = "" }: Props) => (
	<svg
		viewBox="0 0 220 210"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.1"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden
		className={className}
	>
		{/* orbit */}
		<g transform="rotate(-18 110 98)">
			<ellipse cx="110" cy="98" rx="104" ry="34" />
			<circle r="3.5" fill="currentColor" stroke="none">
				<animateMotion
					dur="9s"
					repeatCount="indefinite"
					path="M214 98A104 34 0 0 1 6 98A104 34 0 0 1 214 98Z"
				/>
			</circle>
		</g>
		{/* box, filled with the card colour so the orbit passes behind it */}
		<path fill="#D5EBFF" d="M42 138V92a30 30 0 0 1 60 0v46Z" />
		<path fill="#D5EBFF" d="M72 62h78a30 30 0 0 1 30 30v46h-78V92a30 30 0 0 0-30-30Z" />
		{/* star on the door, same proportions as the one in the CTC logo */}
		<path d="M72 86.5v23M53 98h38M58.6 89.7l26.8 16.6M85.4 89.7l-26.8 16.6" />
		{/* flag */}
		<circle cx="140" cy="100" r="3" />
		<path fill="#D5EBFF" d="M140 97V34h24l-6 8 6 8h-24" />
		{/* post */}
		<path d="M116 138v62M130 138v62M100 200h46" />
	</svg>
);
