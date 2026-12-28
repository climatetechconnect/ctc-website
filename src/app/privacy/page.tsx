import type { Metadata } from "next";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import privacy from "@/data/privacy.json";

export const metadata: Metadata = {
	title: privacy.meta_title,
	description: privacy.meta_description,
};

// Text between ** ** is shown in bold.
const withBold = (text: string) =>
	text.split("**").map((part, index) =>
		index % 2 ? (
			<strong key={index} className="font-semibold">
				{part}
			</strong>
		) : (
			part
		),
	);

const Privacy = () => (
	<Container className="pb-20 pt-10 md:pb-28">
		<div className="max-w-2xl">
			<Heading is="h1" className="mb-4 text-4xl font-light md:text-5xl">
				{privacy.title}
			</Heading>
			<Text is="p" className="mb-8 font-sometype-mono text-sm">
				{privacy.updated}
			</Text>
			<Text is="p" className="text-gray-900">
				{privacy.intro}
			</Text>
			{privacy.sections.map((section) => (
				<section key={section.title} className="mt-12">
					<Heading is="h2" className="mb-4 text-2xl font-light">
						{section.title}
					</Heading>
					<div className="flex flex-col gap-4">
						{section.text.map((text) => (
							<Text key={text} is="p" className="text-gray-900">
								{withBold(text)}
							</Text>
						))}
					</div>
				</section>
			))}
		</div>
	</Container>
);

export default Privacy;
