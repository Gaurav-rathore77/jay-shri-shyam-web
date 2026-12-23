import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { PageHero } from "@/components/common/PageHero";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Contact JAY SHRI SHYAM TRANSPORT in Mundka, Delhi by phone or WhatsApp, or send a transport enquiry.",
  path: "/contact",
  keywords: ["transport service contact Delhi", "transport quote Mundka"],
});

const copy = {
  en: {
    eyebrow: "Contact Us",
    title: "Let's Move Your Business Forward",
    description:
      "Call us, message us on WhatsApp, or share your transportation requirement below. Our team will discuss the right vehicle, route and charges with you.",
    formEyebrow: "Enquiry Form",
    formTitle: "Tell us about your movement",
    formDescription:
      "Fill in the details below. We will prepare a WhatsApp message you can review and send to the company number you choose.",
  },
  hi: {
    eyebrow: "संपर्क करें",
    title: "आइए आपके व्यवसाय को आगे बढ़ाएं",
    description:
      "हमें कॉल करें, WhatsApp पर संदेश भेजें, या नीचे अपनी ट्रांसपोर्ट आवश्यकता साझा करें। हमारी टीम आपके साथ सही वाहन, रूट और शुल्क पर चर्चा करेगी।",
    formEyebrow: "पूछताछ फॉर्म",
    formTitle: "हमें अपने शिपमेंट के बारे में बताएं",
    formDescription:
      "नीचे विवरण भरें। हम एक WhatsApp संदेश तैयार करेंगे, जिसे आप जांच सकते हैं और अपनी चुनी हुई कंपनी नंबर पर भेज सकते हैं।",
  },
} as const;

export default async function ContactPage() {
  const lang = await getLang();
  const t = copy[lang];

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        path="/contact"
        title={t.title}
        description={t.description}
      />

      <section className="section-padding bg-mist">
        <div className="container mx-auto grid gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-12 lg:px-12">
          <ContactDetails lang={lang} />

          <div className="rounded-4xl border border-navy/10 bg-white p-7 shadow-card sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              {t.formEyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              {t.formTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t.formDescription}
            </p>

            <ContactEnquiryForm lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
