import type { Metadata } from "next";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/Decor";
import { Faq } from "@/components/ui/Faq";
import {
  HomeContact,
  HomeGovernance,
  HomeGroup,
  HomeLeadership,
  HomePortfolio,
  HomePress,
  // HomeStats,
} from "@/components/sections/home";

export async function generateMetadata({ params }: PageProps<"/[lang]/grupo">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return buildMetadata({
    lang,
    route: "group",
    dict,
    title: dict.meta.group.title,
    description: dict.meta.group.description,
  });
}

export default async function GroupPage({ params }: PageProps<"/[lang]/grupo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return null;
  const dict = await getDictionary(lang);
  const props = { lang, dict };

  return (
    <>
      {/* <HomeStats {...props} /> */}
      <HomeGroup {...props} />
      <HomePortfolio {...props} />
      <HomeLeadership {...props} />
      <HomeGovernance {...props} />
      <HomePress {...props} />
      <HomeContact {...props} />
      <div className="bg-sunken">
        <Faq id="faq" eyebrow={dict.common.faqEyebrow} title={dict.home.faq.title} items={dict.home.faq.items} />
      </div>
      <JsonLd
        data={[
          webPageJsonLd({ lang, route: "group", name: dict.meta.group.title, description: dict.meta.group.description }),
          breadcrumbJsonLd(lang, dict, [{ route: "group", name: dict.nav.links.grupo }]),
          faqJsonLd(dict.home.faq.items),
        ]}
      />
    </>
  );
}
