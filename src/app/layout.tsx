import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/onepage/Header";
import { Footer } from "@/components/organisms/Footer";
import "./globals.css";

// Font files are kept in the project, so the site never depends on Google Fonts being reachable.
const montserrat = localFont({
	src: "../fonts/Montserrat-latin.woff2",
	weight: "100 900",
	variable: "--font-montserrat",
});

const sometypeMono = localFont({
	src: "../fonts/SometypeMono-latin.woff2",
	weight: "400 700",
	variable: "--font-sometype-mono",
});

export const metadata: Metadata = {
	title: "Climate Tech Connect",
	robots: {
		index: true,
		follow: true,
	},
	openGraph: {
		images: [
			{
				url: "https://climatetechconnect.nl/img/meta/og_image.jpg",
				width: 1400,
				height: 732,
				type: "image/jpg",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		images: [
			{
				url: "https://climatetechconnect.nl/img/meta/og_image.jpg",
				width: 1400,
				height: 732,
				type: "image/jpg",
			},
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" prefix="og: http://ogp.me/ns#">
			<body className={`${montserrat.variable} ${sometypeMono.variable}`}>
				<Header />
				<main>{children}</main>
				<Footer />
			</body>
		</html>
	);
}
