import type { Metadata } from "next";
import { Hero } from "@/components/onepage/Hero";
import { ClimateTech } from "@/components/onepage/ClimateTech";
import { About } from "@/components/onepage/About";
import { WhatWeDo } from "@/components/onepage/WhatWeDo";
import { PastEvents } from "@/components/onepage/PastEvents";
import { Join } from "@/components/onepage/Join";
import { LogosSection } from "@/components/organisms/LogosSection";
import page from "@/data/onepage.json";
import common from "@/data/common.json";

export const metadata: Metadata = {
	title: page.meta_title,
	description: page.meta_description,
};

const Home = () => (
	<div>
		<Hero />
		<ClimateTech />
		<WhatWeDo />
		<PastEvents />
		<LogosSection heading="Our partners" logos={common.our_partners} />
		<Join />
		<About />
	</div>
);

export default Home;
