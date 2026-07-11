import { setRequestLocale } from "next-intl/server";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import BeanJourney from "@/components/sections/BeanJourney";
import Story from "@/components/sections/Story";
import About from "@/components/sections/About";
import Shop from "@/components/sections/Shop";
import BrewGuide from "@/components/sections/BrewGuide";
import Stockists from "@/components/sections/Stockists";
import Subscription from "@/components/sections/Subscription";
import Footer from "@/components/sections/Footer";
import ScrollReveals from "@/components/ScrollReveals";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ScrollReveals />
      <Header />
      <main>
        <Hero />
        <BeanJourney />
        <Story />
        <About />
        <Shop />
        <BrewGuide />
        <Stockists />
        <Subscription />
      </main>
      <Footer />
    </>
  );
}
