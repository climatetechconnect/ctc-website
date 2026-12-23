import type { Metadata } from "next";
import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
import { Text } from "@/components/atoms/Text";

// Old addresses that now forward to a part of the one-page site.
// The old pages themselves are kept in src/app/_old-pages and are not published.
const forwards: Record<string, string> = {
	"about-us": "/#about",
	community: "/#what-we-do",
	membership: "/#join",
	"contact-us": "/#join",
	services: "/#what-we-do",
	"services/matchmaking": "/#what-we-do",
	"services/deal-closing": "/#what-we-do",
	"services/consortia-creation": "/#what-we-do",
	"services/pitchdeck-creation": "/#what-we-do",
	"talent-pool": "/",
};

export const dynamicParams = false;

export const generateStaticParams = () =>
	Object.keys(forwards).map((path) => ({ old: path.split("/") }));

export const metadata: Metadata = {
	title: "Climate Tech Connect",
	robots: { index: false, follow: true },
};

type Props = { params: Promise<{ old: string[] }> };

const OldPage = async ({ params }: Props) => {
	const target = forwards[(await params).old.join("/")];
	return (
		<Container className="flex flex-col items-start gap-6 pb-44 pt-20">
			<meta httpEquiv="refresh" content={`0;url=${target}`} />
			<Text is="p">This page has moved to our homepage.</Text>
			<Button href={target} hasArrow>
				Go there
			</Button>
		</Container>
	);
};

export default OldPage;
