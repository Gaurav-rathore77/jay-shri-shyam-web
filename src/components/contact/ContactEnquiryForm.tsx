"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { siteConfig } from "@/data/site";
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
  contact: siteConfig.phones[0],
};

const labels: Record<Field, string> = {
  fullName: "Full Name",
  mobile: "Mobile Number",
  pickup: "Pickup Location",
  destination: "Destination",
  material: "Material Type",
  vehicle: "Vehicle Requirement",
  weight: "Approximate Weight",
  message: "Additional Message",
  contact: "Send enquiry to",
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
  "Pickup Vehicles",
  "Light Commercial Vehicles",
  "Medium Trucks",
  "Heavy Commercial Trucks",
  "Multi-Axle Vehicles",
  "Specialized Vehicles",
  "Not sure yet",
];

const inputBase =
  "mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-slate-400 focus:border-orange focus:ring-2 focus:ring-orange/15";

function cleanMobile(value: string): string {
  return value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").slice(-10);
}

interface TextFieldProps {
  id: Field;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

function TextField({ id, value, onChange, error, placeholder, type = "text", required }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {labels[id]}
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

export function ContactEnquiryForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSuccess(false);
  }

  function validate(): Partial<Record<Field, string>> {
    const next: Partial<Record<Field, string>> = {};
    for (const field of requiredFields) {
      if (!values[field].trim()) {
        next[field] = `${labels[field]} is required.`;
      }
    }
    if (values.mobile.trim() && !/^[6-9]\d{9}$/.test(cleanMobile(values.mobile))) {
      next.mobile = "Enter a valid 10-digit Indian mobile number.";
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

    const message = [
      "New Transport Enquiry",
      "",
      `Full Name: ${values.fullName.trim()}`,
      `Mobile Number: +91 ${cleanMobile(values.mobile)}`,
      `Pickup Location: ${values.pickup.trim()}`,
      `Destination: ${values.destination.trim()}`,
      `Material Type: ${values.material.trim()}`,
      `Vehicle Requirement: ${values.vehicle}`,
      `Approximate Weight: ${values.weight.trim()}`,
      `Additional Message: ${values.message.trim() || "Not provided"}`,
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
          value={values.fullName}
          onChange={(value) => update("fullName", value)}
          error={errors.fullName}
          placeholder="Your full name"
          required
        />
        <TextField
          id="mobile"
          value={values.mobile}
          onChange={(value) => update("mobile", value)}
          error={errors.mobile}
          placeholder="10-digit mobile number"
          type="tel"
          required
        />
        <TextField
          id="pickup"
          value={values.pickup}
          onChange={(value) => update("pickup", value)}
          error={errors.pickup}
          placeholder="City, area or address"
          required
        />
        <TextField
          id="destination"
          value={values.destination}
          onChange={(value) => update("destination", value)}
          error={errors.destination}
          placeholder="City, area or address"
          required
        />
        <TextField
          id="material"
          value={values.material}
          onChange={(value) => update("material", value)}
          error={errors.material}
          placeholder="e.g. household goods, machinery"
          required
        />
        <TextField
          id="weight"
          value={values.weight}
          onChange={(value) => update("weight", value)}
          error={errors.weight}
          placeholder="e.g. 500 kg"
          required
        />

        <div className="sm:col-span-2">
          <label htmlFor="vehicle" className="text-sm font-semibold text-navy">
            Vehicle Requirement<span className="ml-1 text-orange-700">*</span>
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
            <option value="">Select a vehicle category</option>
            {vehicleOptions.map((option) => (
              <option key={option} value={option}>
                {option}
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
            {labels.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder="Anything else we should know?"
            className={cn(inputBase, "resize-y")}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact" className="text-sm font-semibold text-navy">
            {labels.contact}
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
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-500">
            The prepared message will open in WhatsApp for this number.
          </p>
        </div>
      </div>

      <div className="mt-7">
        <PrimaryButton type="submit" fullWidth icon={<Send size={17} aria-hidden="true" />}>
          Prepare WhatsApp Enquiry
        </PrimaryButton>
      </div>

      {success ? (
        <div
          role="status"
          className="mt-6 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="font-bold">Your enquiry message is ready in WhatsApp.</p>
            <p className="mt-1 leading-relaxed text-emerald-800">
              Review and send the message there to complete your enquiry. Nothing has been
              stored on this website.
            </p>
          </div>
        </div>
      ) : null}

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
        <ArrowRight size={14} className="mt-0.5 shrink-0 text-orange" aria-hidden="true" />
        This form prepares a prefilled WhatsApp message. It does not submit data to a server.
      </p>
    </form>
  );
}

export default ContactEnquiryForm;
