import Image from "next/image";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { AnimatedCircle } from "@/components/atoms/AnimatedCircle";
import { Badge } from "@/svg/Badge";
import page from "@/data/onepage.json";

export const PastEvents = () => (
	<section id="events" className="scroll-mt-24">
		<Container className="pb-20 md:pb-28">
			<Heading is="h2" className="mb-4 text-4xl font-light md:text-5xl">
				{page.events.title}
			</Heading>
			<Text is="p" className="mb-12 text-sm/6">
				{page.events.intro}
			</Text>
			<ul className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
				{page.events.items.map((event, index, all) => (
					<li
						key={event.title}
						className={`flex w-[80vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl sm:w-auto ${event.color} ${index === 0 ? "sm:col-span-2" : ""} ${index === all.length - 1 ? "lg:col-span-3 lg:flex-row" : ""}`}
					>
						<div
							className={`relative h-52 w-full shrink-0 overflow-hidden bg-gray-800 ${index === all.length - 1 ? "lg:h-64 lg:w-2/3" : ""}`}
						>
							{event.image ? (
								<Image
									src={`/img/events/past/${event.image}.jpg`}
									alt={event.title}
									fill
									className="object-cover"
								/>
							) : (
								<>
									<AnimatedCircle
										className="absolute left-[8%] top-[34%] h-16 w-64 -rotate-12"
										orbitSpeed={2400}
									/>
									<AnimatedCircle
										className="absolute left-[8%] top-[34%] h-16 w-64 rotate-12"
										orbitDirection="counterclockwise"
										orbitSpeed={2400}
									/>
								</>
							)}
						</div>
						<div className="relative flex grow flex-col items-start p-6">
							{event.label && (
								<div className="absolute right-5 top-4 flex h-14 w-14 items-center justify-center">
									<Badge className="absolute inset-0 h-full w-full" />
									<Text className="relative w-min text-center font-sometype-mono text-4xs/[0.625rem] lowercase text-white">
										{event.label}
									</Text>
								</div>
							)}
							<Text className="mb-3 font-sometype-mono text-sm uppercase text-gray-900">
								{event.date}
							</Text>
							<Text className="text-xs/5 text-gray-900">{event.prefix}</Text>
							<Heading is="h3" className="mb-3 text-2xl">
								{event.title}
							</Heading>
							<Text className="mb-5 text-xs/5 text-gray-900">{event.place}</Text>
							{event.url && (
								<a
									href={event.url}
									target="_blank"
									rel="noreferrer"
									aria-label={`View event: ${event.title}`}
									className="mt-auto font-sometype-mono text-md text-gray-900 underline underline-offset-4 hover:text-gray-500"
								>
									view event
								</a>
							)}
						</div>
					</li>
				))}
			</ul>
		</Container>
	</section>
);
