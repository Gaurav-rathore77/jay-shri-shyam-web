import type { Lang } from "@/lib/i18n";
import * as en from "./site";
import * as hi from "./site.hi";

export type SiteText = {
  description: string;
  location: string;
  coverage: string;
  fleetSize: string;
};

const siteTextByLang: Record<Lang, SiteText> = {
  en: {
    description: en.siteConfig.description,
    location: en.siteConfig.location,
    coverage: en.siteConfig.coverage,
    fleetSize: en.siteConfig.fleetSize,
  },
  hi: hi.siteTextHi,
};

/** Localised company details used in headings, badges and contact blocks. */
export function getSiteText(lang: Lang): SiteText {
  return siteTextByLang[lang];
}

/** Localised content collections for every page. */
export function getSiteContent(lang: Lang) {
  if (lang === "hi") {
    return {
      navigation: hi.navigationHi,
      homeServices: hi.homeServicesHi,
      fleetCategories: hi.fleetCategoriesHi,
      trustItems: hi.trustItemsHi,
      whyChooseUs: hi.whyChooseUsHi,
      detailServices: hi.detailServicesHi,
      fleetTypes: hi.fleetTypesHi,
      aboutApproach: hi.aboutApproachHi,
      aboutCapabilities: hi.aboutCapabilitiesHi,
      serviceProcess: hi.serviceProcessHi,
      faqItems: hi.faqItemsHi,
      processSteps: hi.processStepsHi,
    };
  }

  return {
    navigation: en.navigation,
    homeServices: en.homeServices,
    fleetCategories: en.fleetCategories,
    trustItems: en.trustItems,
    whyChooseUs: en.whyChooseUs,
    detailServices: en.detailServices,
    fleetTypes: en.fleetTypes,
    aboutApproach: en.aboutApproach,
    aboutCapabilities: en.aboutCapabilities,
    serviceProcess: en.serviceProcess,
    faqItems: en.faqItems,
    processSteps: en.processSteps,
  };
}
