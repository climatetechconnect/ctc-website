import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { AnimatedList } from "@/components/molecules/AnimatedList";
import { Cards } from "@/components/organisms/Cards";
import page from "@/data/onepage.json";

const { climate_tech: section } = page;

// Same expandable blocks as on the old Services page
const cards = section.pillars.map(({ title, text, items }, index) => ({
	id: index + 1,
	title,
	content: (
		<div className="flex w-full flex-col items-start px-6 pb-8 pt-6 lg:min-h-96 lg:px-9 lg:py-10">
			<Heading is="h3" className="text-2xl md:text-3xl">
				{title}
			</Heading>
			<Text is="p" className="mt-8 max-w-lg text-base/7 text-gray-900 md:mt-12">
				{text}
			</Text>
			<AnimatedList
				items={items}
				className="mt-9 lg:mt-auto [&_p]:text-gray-900 [&_span]:text-gray-900"
			/>
		</div>
	),
}));

export const ClimateTech = () => (
	<section id="climate-tech" className="scroll-mt-24 bg-white py-20 md:py-28">
		<Container>
			<div className="grid gap-8 lg:grid-cols-5 lg:gap-16">
				<Heading
					is="h2"
					className="text-balance text-4xl font-light md:text-5xl/[3.5rem] lg:col-span-3"
				>
					{section.title}
				</Heading>
				<div className="flex flex-col gap-5 lg:col-span-2">
					{section.text.map((text) => (
						<Text key={text} is="p" className="text-base/7">
							{text}
						</Text>
					))}
				</div>
			</div>
			<div className="mt-14">
				<Cards cards={cards} />
			</div>
		</Container>
	</section>
);
