"use client";

import { useState, useMemo } from "react";
import {
  Sparkles,
  Calendar,
  ShieldCheck,
  Award,
  Clock,
  CheckCircle2,
  Phone,
  MapPin,
  Star,
  ArrowRight,
  Loader2,
  HeartPulse,
  Lock,
} from "lucide-react";
import {
  TREATMENTS,
  SPECIALISTS,
  TIME_SLOTS,
  type ClinicCategory,
} from "@/data/clinicData";

interface BookingConfirmation {
  bookingRef: string;
  treatment: string;
  specialist: string;
  date: string;
  timeSlot: string;
  prepNote: string;
}

export default function ClinicClient() {
  const [activeCategory, setActiveCategory] = useState<ClinicCategory>("all");
  const [selectedTreatment, setSelectedTreatment] = useState(TREATMENTS[0].name);
  const [selectedSpecialist, setSelectedSpecialist] = useState(SPECIALISTS[0].name);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [date, setDate] = useState("2026-02-14");
  const [visitType, setVisitType] = useState<"In-Clinic Private Consult" | "Virtual 3D Video Consult">(
    "In-Clinic Private Consult"
  );
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const filteredTreatments = useMemo(
    () =>
      activeCategory === "all"
        ? TREATMENTS
        : TREATMENTS.filter((t) => t.category === activeCategory),
    [activeCategory]
  );

  function jumpToBooking(treatmentName: string) {
    setSelectedTreatment(treatmentName);
    setConfirmation(null);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          treatment: selectedTreatment,
          specialist: selectedSpecialist,
          date,
          timeSlot: selectedSlot,
          visitType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not reserve slot.");
      } else {
        setConfirmation(data);
      }
    } catch {
      setError("Network error. Please call our concierge at (310) 555-0182.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900">
      {/* Top Clinical Concierge Bar */}
      <div className="bg-[#0D2B2F] px-4 py-2 text-xs text-stone-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#D8B98E]" />
            <span>HIPAA-Compliant Patient Booking • Beverly Hills &amp; Miami Clinics • 0% APR Financing Available</span>
          </div>
          <a href="tel:+13105550182" className="inline-flex items-center gap-1.5 font-semibold text-[#E5C9A2] hover:underline">
            <Phone className="h-3.5 w-3.5" />
            Concierge: (310) 555-0182
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FDFCFB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D2B2F] text-[#E5C9A2]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="font-serif text-xl font-bold tracking-wide text-[#0D2B2F]">LUMINA</div>
              <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-stone-500">
                Aesthetics &amp; Cosmetic Dental
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-bold uppercase tracking-widest text-stone-600 md:flex">
            <a href="#treatments" className="hover:text-[#0D2B2F] transition">Treatments</a>
            <a href="#specialists" className="hover:text-[#0D2B2F] transition">Doctors</a>
            <a href="#membership" className="hover:text-[#0D2B2F] transition">VIP Club</a>
            <a href="#booking" className="hover:text-[#0D2B2F] transition">Book Consult</a>
          </nav>

          <a
            href="#booking"
            className="rounded-full bg-[#0D2B2F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#154147]"
          >
            Reserve Consultation
          </a>
        </div>
      </header>

      {/* Luxury Medical Hero */}
      <section className="relative overflow-hidden bg-[#0D2B2F] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, #C6A477 0%, transparent 45%), radial-gradient(circle at 15% 85%, #2A6F77 0%, transparent 45%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#E5C9A2] ring-1 ring-white/15">
              <Award className="h-3.5 w-3.5" />
              Board-Certified Cosmetic Dentistry, Med Spa &amp; Dermatology
            </div>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-6xl">
              Refined Aesthetics &amp; <span className="italic text-[#E5C9A2]">Natural Confidence</span> Under One Roof.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300">
              From ultra-thin Swiss porcelain veneers to ultrasound-guided injectables, BBL HEROic™ laser resurfacing,
              and private facial plastic consultations—experience white-glove clinical precision.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#D8B98E] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D2B2F] shadow-lg transition hover:bg-[#e5c9a2]"
              >
                Book 3D Aesthetic Consult
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#treatments"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
              >
                Explore Treatment Menu
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div>
                <div className="font-serif text-2xl font-bold text-[#E5C9A2]">4.98★</div>
                <div className="mt-1 text-xs text-stone-300">980+ Patient Reviews</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#E5C9A2]">3D Sim</div>
                <div className="mt-1 text-xs text-stone-300">Preview Results First</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#E5C9A2]">AAAASF</div>
                <div className="mt-1 text-xs text-stone-300">Accredited Suite</div>
              </div>
            </div>
          </div>

          {/* Right Clinical Trust Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white/10 p-7 backdrop-blur-md ring-1 ring-white/20">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#E5C9A2]">
                <span>Next Available Concierge Slots</span>
                <HeartPulse className="h-4 w-4" />
              </div>

              <div className="mt-5 space-y-3">
                {[
                  { label: "Cosmetic Dental & Veneers", doctor: "Dr. Elena Vance, DDS", next: "Tomorrow • 11:00 AM" },
                  { label: "Injectables & BBL Laser", doctor: "Dr. Maya Lin, MD", next: "Today • 3:00 PM" },
                  { label: "Facial Plastic 3D Consult", doctor: "Dr. Julian Sterling, MD", next: "Thu • 1:30 PM" },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    className="flex items-center justify-between rounded-2xl bg-[#092023]/80 p-4 ring-1 ring-white/10"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{slot.label}</div>
                      <div className="text-xs text-stone-400">{slot.doctor}</div>
                    </div>
                    <span className="rounded-full bg-[#D8B98E]/20 px-3 py-1 text-[11px] font-bold text-[#E5C9A2]">
                      {slot.next}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#booking"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0D2B2F] transition hover:bg-stone-100"
              >
                <Calendar className="h-4 w-4" />
                Instant Online Scheduling →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Menu */}
      <section id="treatments" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B4F]">
                Signature Procedures
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D2B2F] sm:text-4xl">
                Curated Clinical Treatment Menu
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Specialties" },
                { id: "dental", label: "Cosmetic Dental" },
                { id: "medspa", label: "Med Spa" },
                { id: "dermatology", label: "Dermatology" },
                { id: "plastics", label: "Plastic Surgery" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id as ClinicCategory)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeCategory === tab.id
                      ? "bg-[#0D2B2F] text-white"
                      : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTreatments.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/80 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0D2B2F]/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0D2B2F]">
                      {t.categoryLabel}
                    </span>
                    {t.popular && (
                      <span className="rounded-full bg-[#D8B98E]/25 px-2.5 py-1 text-[10px] font-bold text-[#7C5D32]">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold text-[#0D2B2F]">{t.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{t.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-stone-600">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1">
                      <Clock className="h-3 w-3 text-[#9A7B4F]" />
                      {t.duration}
                    </span>
                    <span className="rounded-lg bg-stone-100 px-2.5 py-1">Downtime: {t.downtime}</span>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-stone-100 pt-4 text-xs text-stone-600">
                    {t.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D2B2F]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-stone-100 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-lg font-extrabold text-[#0D2B2F]">{t.price}</span>
                    <span className="text-xs font-semibold text-[#9A7B4F]">or {t.monthlyFrom}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToBooking(t.name)}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2B2F] py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#17464d]"
                  >
                    Book This Treatment
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board-Certified Specialists */}
      <section id="specialists" className="bg-stone-100/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B4F]">
              Medical Leadership
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D2B2F] sm:text-4xl">
              Board-Certified Doctors &amp; Master Injectors
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SPECIALISTS.map((doc) => (
              <div key={doc.name} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0D2B2F] font-serif text-xl font-bold text-[#E5C9A2]">
                  {doc.name.split(" ")[1][0]}
                  {doc.name.split(" ")[2][0]}
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#0D2B2F]">{doc.name}</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9A7B4F]">{doc.role}</p>
                <p className="mt-3 text-xs text-stone-600">{doc.credentials}</p>
                <div className="mt-4 space-y-1 border-t border-stone-100 pt-4 text-xs">
                  <div className="font-semibold text-stone-800">{doc.experience}</div>
                  <div className="text-stone-500">Focus: {doc.specialty}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP Glow Membership Banner */}
      <section id="membership" className="bg-[#0D2B2F] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C9A2]">
              Lumina Glow VIP Membership
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Monthly Medical-Grade Facial + 15% Off All Injectables &amp; Lasers
            </h2>
            <p className="mt-3 text-sm text-stone-300">
              $199/month banked directly toward treatments, plus priority same-week booking and complimentary annual
              VISIA 3D skin analysis.
            </p>
          </div>
          <button
            type="button"
            onClick={() => jumpToBooking("Lumina Glow VIP Membership Enrollment")}
            className="shrink-0 rounded-full bg-[#D8B98E] px-8 py-4 text-xs font-extrabold uppercase tracking-wider text-[#0D2B2F] transition hover:bg-[#e5c9a2]"
          >
            Join VIP Club — $199/mo
          </button>
        </div>
      </section>

      {/* Interactive Concierge Appointment Booking */}
      <section id="booking" className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-stone-200">
            <div className="bg-[#0D2B2F] px-6 py-8 text-white sm:px-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C9A2]">
                    Private Patient Concierge
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-semibold">Reserve Your Consultation</h2>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  HIPAA-Safe Encrypted Form
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              {confirmation ? (
                <div className="rounded-2xl bg-emerald-50 p-8 text-center ring-1 ring-emerald-200">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-emerald-800">
                    Appointment Confirmed • Ref #{confirmation.bookingRef}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#0D2B2F]">
                    We Look Forward to Welcoming You
                  </h3>
                  <div className="mx-auto mt-5 max-w-md space-y-2 rounded-xl bg-white p-4 text-left text-sm ring-1 ring-emerald-200/70">
                    <div className="flex justify-between">
                      <span className="text-stone-500">Treatment</span>
                      <span className="font-bold text-stone-900">{confirmation.treatment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Provider</span>
                      <span className="font-bold text-stone-900">{confirmation.specialist}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Date &amp; Time</span>
                      <span className="font-bold text-[#0D2B2F]">
                        {confirmation.date} at {confirmation.timeSlot}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-stone-600">{confirmation.prepNote}</p>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="mt-6 rounded-full bg-[#0D2B2F] px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Select Procedure
                      </label>
                      <select
                        value={selectedTreatment}
                        onChange={(e) => setSelectedTreatment(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm font-medium focus:border-[#0D2B2F] focus:bg-white focus:outline-none"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name} ({t.price})
                          </option>
                        ))}
                        <option value="Lumina Glow VIP Membership Enrollment">
                          Lumina Glow VIP Membership ($199/mo)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Preferred Specialist
                      </label>
                      <select
                        value={selectedSpecialist}
                        onChange={(e) => setSelectedSpecialist(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm font-medium focus:border-[#0D2B2F] focus:bg-white focus:outline-none"
                      >
                        {SPECIALISTS.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name} — {s.role}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Preferred Date
                      </label>
                      <input
                        required
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm font-medium focus:border-[#0D2B2F] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Consultation Format
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {(["In-Clinic Private Consult", "Virtual 3D Video Consult"] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setVisitType(type)}
                            className={`rounded-xl px-3 py-3 text-xs font-bold transition ring-1 ${
                              visitType === type
                                ? "bg-[#0D2B2F] text-white ring-[#0D2B2F]"
                                : "bg-stone-50 text-stone-700 ring-stone-200 hover:bg-stone-100"
                            }`}
                          >
                            {type.replace(" Consult", "")}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Available Time Windows
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                            selectedSlot === slot
                              ? "bg-[#D8B98E] text-[#0D2B2F]"
                              : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm focus:border-[#0D2B2F] focus:bg-white focus:outline-none"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Mobile Phone *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm focus:border-[#0D2B2F] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm focus:border-[#0D2B2F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs font-bold text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2B2F] py-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#17464d] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Private Slot...
                      </>
                    ) : (
                      <>Confirm Consultation Reservation →</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-[#092023] py-10 text-xs text-stone-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-serif text-base font-bold text-white">
            LUMINA AESTHETICS &amp; DENTAL
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#D8B98E]" />
              436 N Bedford Dr, Beverly Hills, CA
            </span>
            <span className="inline-flex items-center gap-1 text-[#E5C9A2]">
              <Star className="h-3.5 w-3.5 fill-[#E5C9A2]" /> 4.98 Patient Rating
            </span>
          </div>
          <div>© 2026 Lumina Medical Group. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
