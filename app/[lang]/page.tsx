import type { Metadata } from "next";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/Decor";
import { Faq } from "@/components/ui/Faq";
import { HomeGroupTeaser } from "@/components/sections/home";
import {
  SoftwareCases,
  SoftwareContact,
  SoftwareHero,
  SoftwareProcess,
  SoftwareServices,
  SoftwareWhy,
} from "@/components/sections/software";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return buildMetadata({
    lang,
    route: "home",
    dict,
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  const dict = await getDictionary(lang);
  const props = { lang, dict };
  const faq = dict.software.faq.items;

  return (
    <>
      <SoftwareHero hero={dict.home.hero} projectsHref="#portfolio" proof={dict.home.hero.proof} />
      {/* Âncoras "portfolio" e "software": já eram usadas por links existentes para a home */}
      <div id="portfolio">
        <SoftwareCases {...props} />
      </div>
      <div id="software" className="border-t border-subtle">
        <SoftwareServices {...props} />
      </div>
      <SoftwareProcess {...props} />
      <SoftwareWhy {...props} />
      <Faq
        id="faq"
        eyebrow={dict.common.faqEyebrow}
        title={dict.home.hiringFaqTitle}
        items={faq}
        action={
          <ButtonLink href="#contato" variant="accent" size="lg">
            {dict.home.hero.ctaPrimary}
          </ButtonLink>
        }
      />
      <div className="border-t border-subtle">
        <SoftwareContact {...props} />
      </div>
      <HomeGroupTeaser {...props} />
      <JsonLd
        data={[
          webPageJsonLd({
            lang,
            route: "home",
            name: dict.meta.home.title,
            description: dict.meta.home.description,
          }),
          faqJsonLd(faq),
        ]}
      />
    </>
  );
}
