"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { trackEvent, TrackingEvent } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import { travelTypeOptions, vehicleOptions } from "./options";

type Fields = {
  name: string;
  mobile: string;
  vehicle: string;
  travelType: string;
  pickup: string;
  destination: string;
  date: string;
  passengers: string;
  notes: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const fieldOrder: (keyof Fields)[] = [
  "name",
  "mobile",
  "vehicle",
  "travelType",
  "pickup",
  "destination",
  "date",
  "passengers",
  "notes",
];

/** Accepts 10-digit Indian mobiles with optional +91 / 0 prefix and spaces. */
function normaliseMobile(raw: string): string | null {
  const digits = raw.replace(/[\s\-()]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function todayIso(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function validate(f: Fields, minDate: string): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!normaliseMobile(f.mobile)) e.mobile = "Enter a valid 10-digit Indian mobile number.";
  if (!f.vehicle) e.vehicle = "Choose a vehicle, or pick “Not sure”.";
  if (!f.travelType) e.travelType = "Select the type of travel.";
  if (f.pickup.trim().length < 2) e.pickup = "Enter a pickup location.";
  if (!f.date) e.date = "Select your travel date.";
  else if (minDate && f.date < minDate) e.date = "Travel date cannot be in the past.";
  if (f.passengers) {
    const n = Number(f.passengers);
    if (!Number.isInteger(n) || n < 1 || n > 100) e.passengers = "Enter a number between 1 and 100.";
  }
  if (f.notes.length > 500) e.notes = "Please keep this under 500 characters.";
  return e;
}

function buildMessage(f: Fields): string {
  const lines = [
    "Hi RV Cabs, I would like to enquire about a booking.",
    "",
    `Name: ${f.name.trim()}`,
    `Mobile: ${normaliseMobile(f.mobile)}`,
    `Vehicle: ${f.vehicle}`,
    `Travel type: ${f.travelType}`,
    `Pickup: ${f.pickup.trim()}`,
  ];
  if (f.destination.trim()) lines.push(`Destination: ${f.destination.trim()}`);
  lines.push(`Travel date: ${new Date(`${f.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`);
  if (f.passengers) lines.push(`Passengers: ${f.passengers}`);
  if (f.notes.trim()) lines.push(`Requirements: ${f.notes.trim()}`);
  return lines.join("\n");
}

export function EnquiryForm({
  defaultVehicle = "",
  defaultTravelType = "",
  location,
  heading = "Check vehicle availability",
  subheading = "Share your trip details. Your enquiry opens in WhatsApp, ready to send to our team.",
}: {
  defaultVehicle?: string;
  defaultTravelType?: string;
  location: string;
  heading?: string;
  subheading?: string;
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Fields>({
    name: "",
    mobile: "",
    vehicle: defaultVehicle,
    travelType: defaultTravelType,
    pickup: "",
    destination: "",
    date: "",
    passengers: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [handoff, setHandoff] = useState<string | null>(null);

  const id = (k: keyof Fields) => `${uid}-${k}`;

  function update(k: keyof Fields, v: string) {
    setValues((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values, todayIso());
    setErrors(found);
    const first = fieldOrder.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    const url = whatsappUrl(buildMessage(values));
    trackEvent(TrackingEvent.EnquiryFormSubmit, {
      method: "whatsapp_handoff",
      link_location: location,
      vehicle: values.vehicle,
      travel_type: values.travelType,
    });
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    if (!win) window.location.href = url;
    setHandoff(url);
  }

  const input =
    "mt-1.5 block w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus:border-leaf focus:outline-none focus:ring-4 focus:ring-leaf/15 aria-[invalid=true]:border-red-600";
  const label = "block text-sm font-semibold text-ink-2";

  function err(k: keyof Fields) {
    return errors[k] ? (
      <p id={`${id(k)}-err`} className="mt-1 text-sm text-red-700">
        {errors[k]}
      </p>
    ) : null;
  }

  const a11y = (k: keyof Fields) => ({
    id: id(k),
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id(k)}-err` : undefined,
  });

  if (handoff) {
    return (
      <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8" role="status">
        <CheckCircle2 className="size-10 text-leaf-600" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">Almost done — press send in WhatsApp</h3>
        <p className="mt-2 text-muted">
          We opened WhatsApp with your enquiry filled in. Your enquiry reaches us only after you press{" "}
          <strong className="text-ink">send</strong> in WhatsApp.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={handoff}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-white hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="size-5" /> Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => setHandoff(null)}
            className="inline-flex h-12 items-center justify-center rounded-full border border-ink/20 px-5 font-semibold hover:bg-sand"
          >
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${uid}-title`}
      className="rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-card)] ring-1 ring-ink/5 sm:p-7"
    >
      <h2 id={`${uid}-title`} className="text-2xl font-bold">
        {heading}
      </h2>
      <p className="mt-1.5 text-sm text-muted">{subheading}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={label}>
            Name <span aria-hidden="true" className="text-leaf-600">*</span>
          </label>
          <input {...a11y("name")} autoComplete="name" required className={input} value={values.name} onChange={(e) => update("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("mobile")} className={label}>
            Mobile number <span aria-hidden="true" className="text-leaf-600">*</span>
          </label>
          <input
            {...a11y("mobile")}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="10-digit mobile"
            required
            className={input}
            value={values.mobile}
            onChange={(e) => update("mobile", e.target.value)}
          />
          {err("mobile")}
        </div>
        <div>
          <label htmlFor={id("vehicle")} className={label}>
            Vehicle required <span aria-hidden="true" className="text-leaf-600">*</span>
          </label>
          <select {...a11y("vehicle")} required className={input} value={values.vehicle} onChange={(e) => update("vehicle", e.target.value)}>
            <option value="">Select vehicle</option>
            {vehicleOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          {err("vehicle")}
        </div>
        <div>
          <label htmlFor={id("travelType")} className={label}>
            Travel type <span aria-hidden="true" className="text-leaf-600">*</span>
          </label>
          <select {...a11y("travelType")} required className={input} value={values.travelType} onChange={(e) => update("travelType", e.target.value)}>
            <option value="">Select travel type</option>
            {travelTypeOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          {err("travelType")}
        </div>
        <div>
          <label htmlFor={id("pickup")} className={label}>
            Pickup location <span aria-hidden="true" className="text-leaf-600">*</span>
          </label>
          <input {...a11y("pickup")} placeholder="Area in Bangalore" required className={input} value={values.pickup} onChange={(e) => update("pickup", e.target.value)} />
          {err("pickup")}
        </div>
        <div>
          <label htmlFor={id("destination")} className={label}>
            Destination
          </label>
          <input {...a11y("destination")} placeholder="e.g. Coorg, Airport" className={input} value={values.destination} onChange={(e) => update("destination", e.target.value)} />
          {err("destination")}
        </div>
        <div>
          <label htmlFor={id("date")} className={label}>
            Travel date <span aria-hidden="true" className="text-leaf-600">*</span>
          </label>
          <input {...a11y("date")} type="date" onFocus={(e) => (e.currentTarget.min = todayIso())} required className={input} value={values.date} onChange={(e) => update("date", e.target.value)} />
          {err("date")}
        </div>
        <div>
          <label htmlFor={id("passengers")} className={label}>
            Passengers
          </label>
          <input
            {...a11y("passengers")}
            type="number"
            inputMode="numeric"
            min={1}
            max={100}
            placeholder="e.g. 10"
            className={input}
            value={values.passengers}
            onChange={(e) => update("passengers", e.target.value)}
          />
          {err("passengers")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("notes")} className={label}>
            Additional requirements
          </label>
          <textarea
            {...a11y("notes")}
            rows={3}
            maxLength={500}
            placeholder="Return date, luggage, AC preference, pickup time…"
            className={`${input} resize-y`}
            value={values.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
          {err("notes")}
        </div>
      </div>

      <button
        type="submit"
        className="group mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgb(15_122_64/0.9)] transition-colors hover:bg-whatsapp-dark"
      >
        <WhatsAppIcon className="size-5" />
        Send Enquiry on WhatsApp
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        Fields marked <span className="text-leaf-600">*</span> are required. We use your details only to respond to this
        enquiry.
      </p>
    </form>
  );
}
