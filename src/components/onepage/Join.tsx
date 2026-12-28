import Link from "next/link";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import { Mailbox } from "@/svg/Mailbox";
import page from "@/data/onepage.json";

const { join, newsletter } = page;
// Without a newsletter link the block is shown only in the local draft, never on the live site.
const showNewsletter = newsletter.url !== "" || process.env.NODE_ENV === "development";

// Many small steps, so the green fades into the dark background without a visible edge.
const glow = `radial-gradient(ellipse 75% 120% at 100% 100%, ${[
	[0.5, 0],
	[0.42, 12],
	[0.32, 25],
	[0.22, 38],
	[0.13, 52],
	[0.06, 67],
	[0.02, 83],
	[0, 100],
]
	.map(([opacity, stop]) => `rgba(41, 231, 148, ${opacity}) ${stop}%`)
	.join(", ")})`;

export const Join = () => (
	<section id="join" className="scroll-mt-24">
		<Container className="py-20 md:py-28">
			<div className={`grid gap-5 ${showNewsletter ? "lg:grid-cols-3" : ""}`}>
				<div className="relative overflow-hidden rounded-2xl bg-gray-800 p-7 md:p-12 lg:col-span-2">
					<div aria-hidden className="absolute inset-0" style={{ background: glow }} />
					<div className="relative z-10">
						<Heading is="h2" className="mb-6 text-3xl font-light text-white md:text-5xl">
							{join.title}
						</Heading>
						<Text is="p" className="mb-10 max-w-lg text-base/7 text-white">
							{join.text}
						</Text>
						<Button
							className="border-green-600 bg-green-600 font-sometype-mono text-gray-900 hover:border-green-100 hover:bg-green-100 hover:text-gray-900"
							href={join.form_url}
							target="_blank"
							hasArrow
						>
							{join.button}
						</Button>
						<Text is="p" className="mt-5 text-xs text-white/80">
							How we handle your data:{" "}
							<Link href="/privacy" className="underline underline-offset-2 hover:text-white">
								privacy statement
							</Link>
						</Text>
					</div>
				</div>
				{showNewsletter && (
					<div className="relative flex min-h-96 flex-col items-start overflow-hidden rounded-2xl bg-blue-400 p-7 md:p-9">
						<Mailbox className="absolute bottom-6 right-5 w-44 text-brown-600 xl:w-52" />
						<Heading is="h2" className="mb-4 text-3xl font-light">
							{newsletter.title}
						</Heading>
						<Text is="p" className="mb-10 text-sm/6 text-gray-900">
							{newsletter.text}
						</Text>
						<div className="relative z-10 mt-auto">
							<Button
								variant="secondary"
								href={newsletter.url || undefined}
								disabled={!newsletter.url}
								target="_blank"
								hasArrow
							>
								{newsletter.button}
							</Button>
							{!newsletter.url && (
								<Text is="p" className="mt-3 text-sm">
									Draft only: needs your Email Octopus link
								</Text>
							)}
						</div>
					</div>
				)}
			</div>
		</Container>
	</section>
);
