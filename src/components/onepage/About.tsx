import Image from "next/image";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import page from "@/data/onepage.json";
import aboutUs from "@/data/about-us.json";

const team = aboutUs.team.members.filter(({ name }) => name !== "Deborah Kreis");

export const About = () => (
	<section id="about" className="scroll-mt-24 bg-white">
		<Container className="py-20 md:py-28">
			<div className="mb-20 grid gap-8 lg:grid-cols-5 lg:gap-16">
				<Heading is="h2" className="text-4xl font-light md:text-5xl lg:col-span-2">
					{page.who.title}
				</Heading>
				<div className="flex flex-col gap-5 lg:col-span-3">
					{page.who.text.map((text) => (
						<Text key={text} is="p" className="text-lg/8">
							{text}
						</Text>
					))}
				</div>
			</div>
			<ul
				id="team"
				className="flex scroll-mt-32 flex-col flex-wrap justify-start gap-x-16 gap-y-8 md:flex-row"
			>
				{team.map((member) => (
					<li
						key={member.name}
						className="flex items-center gap-5 md:flex-col md:items-start md:gap-8"
					>
						<div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-green-200 md:h-56 md:w-56">
							<Image src={member.image.src} alt="" fill className="object-cover" />
						</div>
						<div>
							<Text is="p" className="font-sometype-mono text-sm uppercase">
								{member.position}
							</Text>
							<a
								href={member.linkedin}
								target="_blank"
								rel="noreferrer"
								className="font-montserrat text-xl font-semibold text-gray-900 underline-offset-4 hover:underline"
							>
								{member.name}
							</a>
							<Text is="p" className="font-sometype-mono text-sm text-blue-600">
								LinkedIn
							</Text>
						</div>
					</li>
				))}
			</ul>
		</Container>
	</section>
);
