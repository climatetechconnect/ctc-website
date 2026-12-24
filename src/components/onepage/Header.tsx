import Link from "next/link";
import { SpinningLogo } from "@/svg/SpinningLogo";
import { Logotype } from "@/svg/Logotype";

export const Header = () => (
	<header className="relative z-40 h-20 lg:h-24">
		<div className="fixed flex h-20 w-full items-center justify-between bg-gray-100/90 px-6 lg:h-24 lg:px-8">
			<Link
				href="/"
				aria-label="Climate Tech Connect"
				className="text-brown-600 transition-colors hover:text-gray-900"
			>
				<Logotype className="h-11 w-auto lg:h-[3.25rem]" />
			</Link>
			<Link
				href="/"
				aria-label="Climate Tech Connect home"
				className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
			>
				<SpinningLogo className="w-12 fill-gray-500" />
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
