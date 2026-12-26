import { Do_Hyeon, Gothic_A1 } from "next/font/google";

import HomeHeader from "@/components/home/HomeHeader";
import HomePrograms from "@/components/home/HomePrograms";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import DiveDestinations from "@/components/home/DiveDestinations";
import PadiCourses from "@/components/home/PadiCourses";
import Gallery from "@/components/home/Gallery";
import Reviews from "@/components/home/Reviews";

import FAQ from "@/components/home/FAQ";
import ReservationCTA from "@/components/home/ReservationCTA";
import { HomeFooter } from "@/components/layout/Footer";

import { siteUrl } from "@/lib/site";
import { loadMetadata } from "@/lib/seoStore";

import "@/components/home/home.css";

const doHyeon = Do_Hyeon({
  variable: "--font-do-hyeon",
  weight: "400",
  subsets: ["latin"],
});

const gothic = Gothic_A1({
  variable: "--font-gothic",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const revalidate = 3600;

export function generateMetadata() {
  return loadMetadata("/");
}

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl + "/#business",
  name: "성산스쿠버",
  alternateName: "SEONG SAN SCUBA",
  url: siteUrl + "/",
  telephone: "+82-64-782-6117",
  address: {
    "@type": "PostalAddress",
    streetAddress: "성산읍 일출로 258-5",
    addressLocality: "서귀포시",
    addressRegion: "제주특별자치도",
    addressCountry: "KR",
  },
  sameAs: ["https://www.instagram.com/sungsanscuba/"],
};

export default function Home() {
  return (
    <div className={`hm ${doHyeon.variable} ${gothic.variable}`}>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        precedence="default"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
      />
      <a className="skip" href="#main">
        본문으로 건너뛰기
      </a>
      <HomeHeader />
      <main id="main">
        <Hero />
        <HomePrograms />
        <AboutSection />
        <WhyChooseUs />
        <DiveDestinations />
        <PadiCourses />
        <Gallery />
        <Reviews />
        <FAQ />
        <ReservationCTA />
      </main>
      <HomeFooter />
    </div>
  );
}
