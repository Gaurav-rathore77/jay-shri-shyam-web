"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { siteConfig } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { cn, formatPhone, whatsappLinkTo } from "@/lib/utils";

type Field =
  | "fullName"
  | "mobile"
  | "pickup"
  | "destination"
  | "material"
  | "vehicle"
  | "weight"
  | "message"
  | "contact";

type Values = Record<Field, string>;

const initialValues: Values = {
  fullName: "",
  mobile: "",
  pickup: "",
  destination: "",
  material: "",
  vehicle: "",
  weight: "",
  message: "",
  contact: siteConfig.primaryContact.phone,
};

const requiredFields: Field[] = [
  "fullName",
  "mobile",
  "pickup",
  "destination",
  "material",
  "vehicle",
  "weight",
];

const vehicleOptions = [
  { value: "Pickup Vehicles", en: "Pickup Vehicles", hi: "पिकअप वाहन" },
  { value: "Light Commercial Vehicles", en: "Light Commercial Vehicles", hi: "लाइट कमर्शियल वाहन" },
  { value: "Medium Trucks", en: "Medium Trucks", hi: "मीडियम ट्रक" },
  { value: "Heavy Commercial Trucks", en: "Heavy Commercial Trucks", hi: "हेवी कमर्शियल ट्रक" },
  { value: "Multi-Axle Vehicles", en: "Multi-Axle Vehicles", hi: "मल्टी-एक्सल वाहन" },
  { value: "Specialized Vehicles", en: "Specialized Vehicles", hi: "स्पेशलाइज्ड वाहन" },
  { value: "Not sure yet", en: "Not sure yet", hi: "अभी तय नहीं है" },
];

type FormCopy = {
  labels: Record<Field, string>;
  placeholders: Record<"fullName" | "mobile" | "pickup" | "destination" | "material" | "weight" | "message", string>;
  vehiclePlaceholder: string;
  requiredError: (label: string) => string;
  mobileError: string;
  contactPrimaryTag: string;
  contactHelper: string;
  submit: string;
  successTitle: string;
  successBody: string;
  footnote: string;
  notProvided: string;
  messageTitle: string;
  messageFields: {
    fullName: string;
    mobile: string;
    pickup: string;
    destination: string;
    material: string;
    vehicle: string;
    weight: string;
    message: string;
  };
};

const copy: Record<Lang, FormCopy> = {
  en: {
    labels: {
      fullName: "Full Name",
      mobile: "Mobile Number",
      pickup: "Pickup Location",
      destination: "Destination",
      material: "Material Type",
      vehicle: "Vehicle Requirement",
      weight: "Approximate Weight",
      message: "Additional Message",
      contact: "Send enquiry to",
    },
    placeholders: {
      fullName: "Your full name",
      mobile: "10-digit mobile number",
      pickup: "City, area or address",
      destination: "City, area or address",
      material: "e.g. household goods, machinery",
      weight: "e.g. 500 kg",
      message: "Anything else we should know?",
    },
    vehiclePlaceholder: "Select a vehicle category",
    requiredError: (label) => `${label} is required.`,
    mobileError: "Enter a valid 10-digit Indian mobile number.",
    contactPrimaryTag: "Primary",
    contactHelper: `The prepared message will open in WhatsApp for this number. ${siteConfig.primaryContact.name} is the primary WhatsApp contact.`,
    submit: "Prepare WhatsApp Enquiry",
    successTitle: "Your enquiry message is ready in WhatsApp.",
    successBody:
      "Review and send the message there to complete your enquiry. Nothing has been stored on this website.",
    footnote:
      "This form prepares a prefilled WhatsApp message. It does not submit data to a server.",
    notProvided: "Not provided",
    messageTitle: "New Transport Enquiry",
    messageFields: {
      fullName: "Full Name",
      mobile: "Mobile Number",
      pickup: "Pickup Location",
      destination: "Destination",
      material: "Material Type",
      vehicle: "Vehicle Requirement",
      weight: "Approximate Weight",
      message: "Additional Message",
    },
  },
  hi: {
    labels: {
      fullName: "पूरा नाम",
      mobile: "मोबाइल नंबर",
      pickup: "पिकअप स्थान",
      destination: "गंतव्य",
      material: "सामग्री का प्रकार",
      vehicle: "वाहन की आवश्यकता",
      weight: "अनुमानित वज़न",
      message: "अतिरिक्त संदेश",
      contact: "पूछताछ भेजें",
    },
    placeholders: {
      fullName: "आपका पूरा नाम",
      mobile: "10 अंकों का मोबाइल नंबर",
      pickup: "शहर, क्षेत्र या पता",
      destination: "शहर, क्षेत्र या पता",
      material: "जैसे घरेलू सामान, मशीनरी",
      weight: "जैसे 500 किग्रा",
      message: "क्या कुछ और है जो हमें जानना चाहिए?",
    },
    vehiclePlaceholder: "वाहन श्रेणी चुनें",
    requiredError: (label) => `${label} आवश्यक है।`,
    mobileError: "मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
    contactPrimaryTag: "प्राथमिक",
    contactHelper: `तैयार संदेश इस नंबर के WhatsApp में खुलेगा। ${siteConfig.primaryContact.name} प्राथमिक WhatsApp संपर्क हैं।`,
    submit: "WhatsApp पूछताछ तैयार करें",
    successTitle: "आपका पूछताछ संदेश WhatsApp में तैयार है।",
    successBody:
      "अपनी पूछताछ पूरी करने के लिए वहां संदेश की समीक्षा करें और उसे भेजें। इस वेबसाइट पर कुछ भी सहेजा नहीं गया है।",
    footnote:
      "यह फॉर्म पहले से भरा हुआ WhatsApp संदेश तैयार करता है। यह किसी सर्वर पर डेटा सबमिट नहीं करता।",
    notProvided: "नहीं दिया गया",
    messageTitle: "नई ट्रांसपोर्ट पूछताछ",
    messageFields: {
      fullName: "पूरा नाम",
      mobile: "मोबाइल नंबर",
      pickup: "पिकअप स्थान",
      destination: "गंतव्य",
      material: "सामग्री का प्रकार",
      vehicle: "वाहन की आवश्यकता",
      weight: "अनुमानित वज़न",
      message: "अतिरिक्त संदेश",
    },
  },
};

const inputBase =
  "mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-slate-400 focus:border-orange focus:ring-2 focus:ring-orange/15";

function cleanMobile(value: string): string {
  return value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").slice(-10);
}

interface TextFieldProps {
  id: Field;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  required,
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {required ? <span className="ml-1 text-orange-700">*</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        aria-required={required}
        autoComplete={id === "fullName" ? "name" : id === "mobile" ? "tel" : "off"}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputBase, error && "border-red-400 focus:border-red-400 focus:ring-red-100")}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle size={13} aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface ContactEnquiryFormProps {
  lang?: Lang;
}

export function ContactEnquiryForm({ lang = "en" }: ContactEnquiryFormProps) {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const t = copy[lang];

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSuccess(false);
  }

  function validate(): Partial<Record<Field, string>> {
    const next: Partial<Record<Field, string>> = {};
    for (const field of requiredFields) {
      if (!values[field].trim()) {
        next[field] = t.requiredError(t.labels[field]);
      }
    }
    if (values.mobile.trim() && !/^[6-9]\d{9}$/.test(cleanMobile(values.mobile))) {
      next.mobile = t.mobileError;
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        firstInvalid?.focus();
      });
      return;
    }

    const selectedVehicle =
      vehicleOptions.find((option) => option.value === values.vehicle)?.[lang] ?? values.vehicle;
    const labels = t.messageFields;
    const message = [
      t.messageTitle,
      "",
      `${labels.fullName}: ${values.fullName.trim()}`,
      `${labels.mobile}: +91 ${cleanMobile(values.mobile)}`,
      `${labels.pickup}: ${values.pickup.trim()}`,
      `${labels.destination}: ${values.destination.trim()}`,
      `${labels.material}: ${values.material.trim()}`,
      `${labels.vehicle}: ${selectedVehicle}`,
      `${labels.weight}: ${values.weight.trim()}`,
      `${labels.message}: ${values.message.trim() || t.notProvided}`,
    ].join("\n");

    window.open(
      whatsappLinkTo(`91${values.contact}`, message),
      "_blank",
      "noopener,noreferrer",
    );
    setSuccess(true);
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="fullName"
          label={t.labels.fullName}
          value={values.fullName}
          onChange={(value) => update("fullName", value)}
          error={errors.fullName}
          placeholder={t.placeholders.fullName}
          required
        />
        <TextField
          id="mobile"
          label={t.labels.mobile}
          value={values.mobile}
          onChange={(value) => update("mobile", value)}
          error={errors.mobile}
          placeholder={t.placeholders.mobile}
          type="tel"
          required
        />
        <TextField
          id="pickup"
          label={t.labels.pickup}
          value={values.pickup}
          onChange={(value) => update("pickup", value)}
          error={errors.pickup}
          placeholder={t.placeholders.pickup}
          required
        />
        <TextField
          id="destination"
          label={t.labels.destination}
          value={values.destination}
          onChange={(value) => update("destination", value)}
          error={errors.destination}
          placeholder={t.placeholders.destination}
          required
        />
        <TextField
          id="material"
          label={t.labels.material}
          value={values.material}
          onChange={(value) => update("material", value)}
          error={errors.material}
          placeholder={t.placeholders.material}
          required
        />
        <TextField
          id="weight"
          label={t.labels.weight}
          value={values.weight}
          onChange={(value) => update("weight", value)}
          error={errors.weight}
          placeholder={t.placeholders.weight}
          required
        />

        <div className="sm:col-span-2">
          <label htmlFor="vehicle" className="text-sm font-semibold text-navy">
            {t.labels.vehicle}<span className="ml-1 text-orange-700">*</span>
          </label>
          <select
            id="vehicle"
            name="vehicle"
            value={values.vehicle}
            onChange={(event) => update("vehicle", event.target.value)}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.vehicle)}
            aria-describedby={errors.vehicle ? "vehicle-error" : undefined}
            className={cn(
              inputBase,
              errors.vehicle && "border-red-400 focus:border-red-400 focus:ring-red-100",
            )}
          >
            <option value="">{t.vehiclePlaceholder}</option>
            {vehicleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {lang === "hi" ? option.hi : option.en}
              </option>
            ))}
          </select>
          {errors.vehicle ? (
            <p id="vehicle-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.vehicle}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold text-navy">
            {t.labels.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder={t.placeholders.message}
            className={cn(inputBase, "resize-y")}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact" className="text-sm font-semibold text-navy">
            {t.labels.contact}
          </label>
          <select
            id="contact"
            name="contact"
            value={values.contact}
            onChange={(event) => update("contact", event.target.value)}
            className={inputBase}
          >
            {siteConfig.phones.map((phone) => (
              <option key={phone} value={phone}>
                +91 {formatPhone(phone)}
                {phone === siteConfig.primaryContact.phone
                  ? ` — ${siteConfig.primaryContact.name} (${t.contactPrimaryTag})`
                  : ""}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-500">{t.contactHelper}</p>
        </div>
      </div>

      <div className="mt-7">
        <PrimaryButton type="submit" fullWidth icon={<Send size={17} aria-hidden="true" />}>
          {t.submit}
        </PrimaryButton>
      </div>

      {success ? (
        <div
          role="status"
          className="mt-6 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="font-bold">{t.successTitle}</p>
            <p className="mt-1 leading-relaxed text-emerald-800">{t.successBody}</p>
          </div>
        </div>
      ) : null}

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
        <ArrowRight size={14} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
        {t.footnote}
      </p>
    </form>
  );
}

export default ContactEnquiryForm;
