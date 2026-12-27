import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillMarquee from "@/components/SkillMarquee";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Footer from "@/components/Footer";
import WelcomeVoice from "@/components/WelcomeVoice";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Navbar locale={locale} />
      <main id="main">
        <Hero intro={dict.hero.intro} cta={dict.hero.cta} />
        <SkillMarquee label={dict.marquee.label} />
        <Projects locale={locale} />
        <Certificates locale={locale} />
      </main>
      <Footer heading={dict.footer.heading} />
      <WelcomeVoice
        src={locale === "en" ? "/audio/welcome-en.mp3" : "/audio/welcome.mp3"}
        caption={dict.welcomeVoice.caption}
        label={dict.welcomeVoice.label}
        dismissLabel={dict.welcomeVoice.dismissLabel}
      />
    </>
  );
}
