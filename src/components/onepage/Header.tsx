import Link from "next/link";
import { LogoIcon } from "@/svg/LogoIcon";
import { Text } from "@/components/atoms/Text";

export const Header = () => (
	<header className="relative z-40 h-24 lg:h-30">
		<div className="fixed flex h-24 w-full items-center justify-between bg-gray-100/90 px-6 lg:h-30 lg:px-8">
			<Text className="text-2xs font-medium tracking-3">
				<Link className="text-brown-600 transition-colors hover:text-gray-900" href="/">
					Climate
					<br />
					Tech
					<br />
					Connect
				</Link>
			</Text>
			<Link
				href="/"
				aria-label="Climate Tech Connect home"
				className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
			>
				<LogoIcon className="w-12 fill-gray-500" />
			</Link>
			<Link
				href="/#join"
				className="rounded-3xl bg-gray-900 px-4 py-1.5 font-sometype-mono text-md uppercase text-white transition-colors hover:bg-gray-700"
			>
				Join us
			</Link>
		</div>
	</header>
);
