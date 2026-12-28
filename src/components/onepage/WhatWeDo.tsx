import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import { Galaxy } from "@/svg/AnimatedGalaxy";
import { Badge } from "@/svg/Badge";
import page from "@/data/onepage.json";

const { events, platform, title } = page.what;

export const WhatWeDo = () => (
	<section id="what-we-do" className="scroll-mt-24">
		<Container className="py-20 md:py-28">
			<div className="mb-12 flex items-start gap-6">
				<Heading is="h2" className="text-4xl font-light md:text-5xl">
					{title}
				</Heading>
				<Galaxy className="-mt-6" />
			</div>
			<div className="grid gap-5 md:grid-cols-2">
				{[
					{ ...events, badge: "", href: "/#events", box: "bg-white", tag: "text-blue-600" },
					{ ...platform, href: "/#join", box: "bg-green-100", tag: "text-gray-900" },
				].map((card) => (
					<div
						key={card.label}
						className={`relative flex min-h-80 flex-col items-start rounded-2xl p-7 md:p-9 ${card.box}`}
					>
						{card.badge && (
							<div className="absolute right-4 top-4 flex h-24 w-24 items-center justify-center md:right-6 md:top-6 md:h-28 md:w-28">
								<Badge className="absolute inset-0 h-full w-full motion-safe:animate-[spin_24s_linear_infinite] [&_path]:fill-blue-600" />
								<Text className="relative w-min text-center font-sometype-mono text-2xs/[0.875rem] lowercase text-white md:text-sm/4">
									{card.badge}
								</Text>
							</div>
						)}
						<Text
							className={`font-sometype-mono text-base uppercase ${card.badge ? "mb-16 md:mb-8" : "mb-8"} ${card.tag}`}
						>
							{card.label}
						</Text>
						<Heading
							is="h3"
							className={`mb-4 text-balance text-3xl font-light md:text-4xl ${card.badge ? "md:pr-24" : ""}`}
						>
							{card.title}
						</Heading>
						<Text is="p" className="mb-10 max-w-lg text-pretty text-base/7 text-gray-900">
							{card.text}
						</Text>
						<Button
							className="mt-auto bg-white font-sometype-mono lowercase"
							href={card.href}
							hasArrow
						>
							{card.link}
						</Button>
					</div>
				))}
			</div>
		</Container>
	</section>
);
