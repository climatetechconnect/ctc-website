import Link from "next/link";
import { LogoIcon } from "@/svg/LogoIcon";
import { Logotype } from "@/svg/Logotype";

// Temporary: way in for Summit 2026 participants, until the CTC platform opens.
const SUMMIT_PLATFORM_URL = "https://www.climatetechsummit.nl/login";

export const Header = () => (
	<>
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
					<LogoIcon className="emblem-spin w-12 fill-gray-500" />
				</Link>
				<div className="flex items-center gap-3">
					<Link
						href={SUMMIT_PLATFORM_URL}
						target="_blank"
						className="hidden rounded-3xl border border-gray-900 px-4 py-1.5 font-sometype-mono text-md uppercase text-gray-900 transition-colors hover:bg-gray-900 hover:text-white lg:block"
					>
						Summit 2026 platform
					</Link>
					<Link
						href="/#join"
						className="rounded-3xl bg-gray-900 px-4 py-1.5 font-sometype-mono text-md uppercase text-white transition-colors hover:bg-green-600 hover:text-gray-900"
					>
						Join us
					</Link>
				</div>
			</div>
		</header>
		{/* Phones and tablets: no room in the bar, so a slim line right below it */}
		<Link
			href={SUMMIT_PLATFORM_URL}
			target="_blank"
			className="mx-6 flex items-center justify-between rounded-3xl border border-gray-900 px-4 py-2 font-sometype-mono text-md uppercase text-gray-900 lg:hidden"
		>
			Summit 2026 platform <span aria-hidden>→</span>
		</Link>
	</>
);
