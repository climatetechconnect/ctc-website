import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import page from "@/data/onepage.json";

const { climate_tech: section } = page;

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
			<ul className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
				{section.pillars.map((pillar) => (
					<li key={pillar.title} className="border-t border-brown-600 pt-5">
						<Heading is="h3" className="mb-3 text-2xl font-light">
							{pillar.title}
						</Heading>
						<Text is="p" className="text-sm/6">
							{pillar.text}
						</Text>
					</li>
				))}
			</ul>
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
