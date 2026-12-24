import Image from "next/image";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import { AnimatedCircle } from "@/components/atoms/AnimatedCircle";
import { Star } from "@/svg/Star";
import { GreenGradient } from "@/svg/GreenGradient";
import page from "@/data/onepage.json";

export const Hero = () => (
	<section className="overflow-hidden">
		<Container className="pb-20 pt-10 md:pb-28 xl:pt-7">
			<div className="grid grid-cols-1 gap-12 lg:grid-cols-7 lg:gap-16 xl:gap-28">
				<header className="flex flex-col items-start justify-between gap-10 lg:col-span-3">
					<div>
						<Heading className="mb-8 text-4xl font-extralight tracking-wider xl:text-6xl/[4.5rem]">
							{page.hero.title}
						</Heading>
						<Text is="p" className="relative mb-4 w-fit pr-12 text-2xl font-normal">
							<span className="twinkle-text">{page.hero.tagline}</span>
							<span aria-hidden>
								<Star className="twinkle-star absolute right-5 top-0 w-4 fill-green-600" />
								<Star className="twinkle-star absolute bottom-0 right-1 w-3 [animation-delay:0.8s]" />
								<Star className="twinkle-star absolute -top-2 right-1 w-2 [animation-delay:1.6s]" />
							</span>
						</Text>
						<Text is="p" className="max-w-100 text-base/7">
							{page.hero.description}
						</Text>
					</div>
					<div className="flex flex-col items-start gap-4 pt-6 lg:pt-10">
						<Text is="p" className="font-sometype-mono text-2xs">
							{page.hero.info}
						</Text>
						<div className="flex flex-wrap items-center gap-x-7 gap-y-4">
							<Button variant="secondary" className="text-base xl:text-xl" href="/#join" hasArrow>
								{page.hero.button}
							</Button>
							<a
								href="#events"
								className="font-sometype-mono text-md text-gray-900 underline underline-offset-4 hover:text-gray-500"
							>
								{page.hero.link}
							</a>
						</div>
					</div>
				</header>
				<div className="grid grid-cols-1 gap-3.5 sm:h-200 sm:grid-cols-3 lg:col-span-4">
					<div className="grid grid-rows-5 gap-3.5">
						<div className="relative row-span-3 w-full overflow-hidden rounded-2xl bg-gray-300 pb-[66%] sm:pb-0">
							<Image
								src="/img/1.png"
								alt="Climate Tech Summit in the Posthoornkerk"
								fill
								className="object-cover"
							/>
							<Text className="absolute bottom-5 left-0 block max-w-full rounded-r-2xl bg-white py-1 pl-4 pr-3 text-right font-sometype-mono text-base uppercase sm:text-2xs/4 md:text-4xs lg:text-3xs xl:text-2xs/5">
								Climate tech events
							</Text>
						</div>
						<div className="row-span-2 flex w-full items-end justify-start rounded-2xl bg-green-500 p-6 pb-[66%] sm:p-4 sm:pb-0 md:p-2 lg:p-3 xl:p-4">
							<Text className="text-xl sm:text-base md:text-2xs lg:text-sm xl:text-base 2xl:text-lg">
								Be matched with a strategic partner from the ecosystem
							</Text>
						</div>
					</div>
					<div className="grid grid-rows-2 gap-3.5">
						<div className="relative row-span-1 w-full overflow-hidden rounded-2xl bg-gray-800 p-6 pb-[66%] sm:p-4 sm:pb-0 md:p-2 lg:p-3 xl:p-4">
							<Text className="text-xl sm:text-base md:text-2xs lg:text-sm xl:text-base 2xl:text-lg">
								Get access to curated, exclusive experiences
							</Text>
							<div className="absolute -right-10 top-0 w-full pb-[100%] sm:bottom-0 sm:top-auto lg:-right-5">
								<AnimatedCircle
									orbitSpeed={2500}
									className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 -rotate-[30deg]"
									orbitingObject={<Star className="h-4 w-4 rotate-6 text-brown-600" />}
								/>
								<AnimatedCircle
									className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2"
									orbitDirection="counterclockwise"
									orbitingObject={<div className="h-2 w-2 rounded-full bg-brown-600" />}
								/>
							</div>
						</div>
						<div className="relative row-span-1 w-full overflow-hidden rounded-2xl bg-gray-300 pb-[66%] sm:pb-0">
							<Image
								src="/img/2.png"
								alt="Guests listening at a CTC event"
								fill
								className="object-cover"
							/>
							<Text className="absolute bottom-5 left-0 block max-w-full rounded-r-2xl bg-white px-2 py-1 text-right font-sometype-mono text-base uppercase sm:text-2xs/4 md:text-4xs lg:text-3xs xl:text-2xs/5">
								Climate community
							</Text>
						</div>
					</div>
					<div className="grid grid-rows-10 gap-3.5">
						<div className="relative row-span-4 w-full overflow-hidden rounded-2xl bg-gray-300 pb-[66%] sm:pb-0">
							<Image src="/img/3.png" alt="Two speakers on stage" fill className="object-cover" />
							<Text className="absolute left-0 top-5 block max-w-full rounded-r-2xl bg-white py-1 pl-4 pr-3 text-right font-sometype-mono text-base uppercase sm:text-2xs/4 md:text-4xs lg:text-3xs xl:text-2xs/5">
								Partnerships
							</Text>
						</div>
						<div className="relative row-span-3 w-full overflow-hidden rounded-2xl bg-gray-300 pb-[66%] sm:pb-0">
							<Image
								src="/img/4.png"
								alt="Panel discussion at a CTC event"
								fill
								className="object-cover"
							/>
							<Text className="absolute bottom-5 left-0 block max-w-full rounded-r-2xl bg-white py-1 pl-4 pr-3 text-right font-sometype-mono text-base uppercase sm:text-2xs/4 md:text-4xs lg:text-3xs xl:text-2xs/5">
								Matchmaking
							</Text>
						</div>
						<div className="sm:pb-auto relative row-span-3 hidden w-full items-start justify-start rounded-2xl bg-pink-500 p-6 pb-[66%] sm:flex sm:p-4 md:p-2 lg:p-3 xl:p-4">
							<GreenGradient className="absolute right-0 top-0 z-0 w-3/4 lg:w-40" />
						</div>
					</div>
				</div>
			</div>
		</Container>
	</section>
);
