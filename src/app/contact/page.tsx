import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { PageHero } from "@/components/common/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Contact JAI SIYA RAM TRANSPORT SERVICE in Mundka, Delhi by phone or WhatsApp, or send a transport enquiry.",
  path: "/contact",
  keywords: ["transport service contact Delhi", "transport quote Mundka"],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        path="/contact"
        title="Let's Move Your Business Forward"
        description="Call us, message us on WhatsApp, or share your transportation requirement below. Our team will discuss the right vehicle, route and charges with you."
      />

      <section className="section-padding bg-mist">
        <div className="container mx-auto grid gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-12 lg:px-12">
          <ContactDetails />

          <div className="rounded-4xl border border-navy/10 bg-white p-7 shadow-card sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              Enquiry Form
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Tell us about your movement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Fill in the details below. We will prepare a WhatsApp message you can review
              and send to the company number you choose.
            </p>

            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
