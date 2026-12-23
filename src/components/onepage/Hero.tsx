import Image from "next/image";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import { AnimatedCircle } from "@/components/atoms/AnimatedCircle";
import { Star } from "@/svg/Star";
import page from "@/data/onepage.json";

const Photo = ({ src, label, alt }: { src: string; label?: string; alt: string }) => (
	<div className="relative min-h-52 w-full overflow-hidden rounded-2xl bg-gray-300">
		<Image src={src} alt={alt} fill className="object-cover" />
		{label && (
			<Text className="absolute bottom-5 left-0 rounded-r-2xl bg-white py-1 pl-4 pr-3 font-sometype-mono text-3xs uppercase xl:text-2xs">
				{label}
			</Text>
		)}
	</div>
);

export const Hero = () => (
	<section className="overflow-hidden">
		<Container className="pb-20 pt-10 md:pb-28 xl:pt-7">
			<div className="grid grid-cols-1 gap-12 lg:grid-cols-7 lg:gap-16 xl:gap-28">
				<header className="flex flex-col items-start justify-between gap-10 lg:col-span-3">
					<div>
						<Heading className="mb-8 text-4xl font-extralight tracking-wider xl:text-6xl/[4.5rem]">
							{page.hero.title}
						</Heading>
						<Text is="p" className="max-w-100 text-lg">
							{page.hero.description}
						</Text>
					</div>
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
				</header>
				<div className="grid grid-cols-2 gap-3.5 sm:h-200 sm:grid-cols-3 lg:col-span-4">
					<div className="grid gap-3.5 sm:grid-rows-[3fr_2fr]">
						<Photo src="/img/1.png" label="Events" alt="Climate Tech Summit in the Posthoornkerk" />
						<div className="flex min-h-36 items-end rounded-2xl bg-green-500 p-4">
							<Text className="text-base text-gray-900">
								Founders, investors and corporates in one room
							</Text>
						</div>
					</div>
					<div className="grid gap-3.5 sm:grid-rows-[2fr_3fr]">
						<div className="relative min-h-36 overflow-hidden rounded-2xl bg-gray-800 p-4">
							<Text className="relative z-10 text-base text-white">
								CTC Connect, our new platform, opens in 2027
							</Text>
							<AnimatedCircle
								orbitSpeed={2500}
								className="absolute -bottom-12 -right-8 w-full -rotate-[30deg] opacity-80"
								orbitingObject={<Star className="h-4 w-4 text-green-600" />}
							/>
						</div>
						<Photo src="/img/2.png" label="Community" alt="Guests listening at a CTC event" />
					</div>
					<div className="col-span-2 grid grid-cols-2 gap-3.5 sm:col-span-1 sm:grid-cols-1 sm:grid-rows-2">
						<Photo src="/img/3.png" alt="Two speakers on stage" />
						<Photo
							src="/img/4.png"
							label="Shared knowledge"
							alt="Panel discussion at a CTC event"
						/>
					</div>
				</div>
			</div>
		</Container>
	</section>
);
