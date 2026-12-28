import Image from "next/image";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import page from "@/data/onepage.json";
import aboutUs from "@/data/about-us.json";

// Shown in this order; anyone not listed here is left out.
const order = ["Paulina Markowska", "Leopold van Oosten", "Gideon van Kleij"];
const team = order.flatMap((name) => aboutUs.team.members.filter((member) => member.name === name));

export const About = () => (
	<section id="about" className="scroll-mt-24 bg-white">
		<Container className="py-20 md:py-28">
			<div className="mb-14 grid gap-8 lg:grid-cols-5 lg:gap-16">
				<Heading is="h2" className="text-4xl font-light md:text-5xl lg:col-span-2">
					{page.who.title}
				</Heading>
				<div className="flex flex-col gap-5 lg:col-span-3">
					<Heading is="h3" className="mb-3 text-2xl font-light md:text-3xl">
						{page.who.mission}
					</Heading>
					{page.who.text.map((text) => (
						<Text key={text} is="p" className="text-base/7">
							{/* **text** in onepage.json is shown in bold */}
							{text.split("**").map((part, i) =>
								i % 2 ? (
									<strong key={i} className="font-semibold text-gray-900">
										{part}
									</strong>
								) : (
									part
								),
							)}
						</Text>
					))}
				</div>
			</div>
			<div className="grid lg:grid-cols-5 lg:gap-16">
				<ul
					id="team"
					className="flex scroll-mt-32 flex-col gap-6 md:flex-row md:gap-10 lg:col-span-3 lg:col-start-3"
				>
					{team.map((member) => (
						<li
							key={member.name}
							className="flex items-center gap-5 md:flex-col md:items-start md:gap-5"
						>
							<div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-green-200 md:h-28 md:w-28">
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
									aria-label={`${member.name} on LinkedIn`}
									className="group block"
								>
									<span className="block font-montserrat text-base font-semibold text-gray-900">
										{member.name}
									</span>
									<span className="block font-sometype-mono text-sm text-blue-600 underline-offset-4 group-hover:underline">
										LinkedIn
									</span>
								</a>
							</div>
						</li>
					))}
				</ul>
			</div>
		</Container>
	</section>
);
