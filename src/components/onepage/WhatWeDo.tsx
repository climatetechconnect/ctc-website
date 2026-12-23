import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import { Galaxy } from "@/svg/AnimatedGalaxy";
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
					{ ...events, href: "/#events", box: "bg-white", tag: "text-blue-600" },
					{ ...platform, href: "/#join", box: "bg-green-100", tag: "text-gray-900" },
				].map((card) => (
					<div
						key={card.label}
						className={`flex min-h-80 flex-col items-start rounded-2xl p-7 md:p-9 ${card.box}`}
					>
						<Text className={`mb-8 font-sometype-mono text-base uppercase ${card.tag}`}>
							{card.label}
						</Text>
						<Heading is="h3" className="mb-4 text-balance text-3xl font-light md:text-4xl">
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
