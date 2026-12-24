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

type TickerProps = {
	items: string[];
	itemClassName: string;
	className?: string;
};

// The list is shown twice so the loop has no gap; screen readers only get the first one.
const Ticker = ({ items, itemClassName, className = "" }: TickerProps) => (
	<div className="ticker flex overflow-hidden">
		{[false, true].map((isCopy) => (
			<ul
				key={String(isCopy)}
				aria-hidden={isCopy}
				className={`ticker-track flex shrink-0 items-center ${className}`}
			>
				{items.map((item) => (
					<li key={item} className={`flex items-center whitespace-nowrap ${itemClassName}`}>
						{item}
						<span aria-hidden className="mx-5 text-base text-brown-600">
							✺
						</span>
					</li>
				))}
			</ul>
		))}
	</div>
);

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
			<Text is="p" className="mb-8 mt-16 font-sometype-mono text-base uppercase text-blue-600">
				{section.taxonomy_title}
			</Text>
		</Container>
		<Ticker
			items={section.categories}
			itemClassName="font-montserrat text-3xl font-light text-gray-900 md:text-4xl"
		/>
		<div className="h-6" />
		<Ticker
			items={section.topics}
			itemClassName="font-sometype-mono text-base lowercase text-gray-500"
			className="ticker-reverse"
		/>
	</section>
);
