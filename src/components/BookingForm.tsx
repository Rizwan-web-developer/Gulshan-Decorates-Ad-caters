import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppLink } from '../data/siteData';

interface BookingFormProps {
  compact?: boolean;
  preselectedEventType?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  whatsapp: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  venue: string;
  decorationRequirements: string;
  cateringRequirements: string;
  estimatedBudget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: '',
  phone: '',
  whatsapp: '',
  eventType: 'Wedding Celebration',
  eventDate: '',
  guestCount: '',
  venue: '',
  decorationRequirements: '',
  cateringRequirements: '',
  estimatedBudget: '',
  message: '',
};

const EVENT_TYPE_OPTIONS = [
  'Wedding Celebration',
  'Mehndi / Dholki Event',
  'Barat Ceremony',
  'Walima Reception',
  'Birthday / Anniversary Party',
  'Family Gathering',
  'Corporate / Formal Event',
];

function resolveEventOption(input?: string): string {
  if (!input) return INITIAL_STATE.eventType;
  const lower = input.toLowerCase();
  if (lower.includes('mehndi')) return 'Mehndi / Dholki Event';
  if (lower.includes('barat')) return 'Barat Ceremony';
  if (lower.includes('walima')) return 'Walima Reception';
  if (lower.includes('birthday') || lower.includes('private')) return 'Birthday / Anniversary Party';
  if (lower.includes('family')) return 'Family Gathering';
  if (lower.includes('corporate')) return 'Corporate / Formal Event';
  return 'Wedding Celebration';
}

const BUDGET_OPTIONS = [
  'Prefer to discuss during consultation',
  'Standard Arrangement',
  'Premium Customized Setup',
  'Full Decoration & Catering Package',
];

export function BookingForm({ compact = false, preselectedEventType }: BookingFormProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    eventType: resolveEventOption(preselectedEventType),
    cateringRequirements:
      preselectedEventType?.toLowerCase().includes('catering')
        ? 'Interested in Wedding / Event Catering & Buffet Arrangements'
        : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [savedReferenceId, setSavedReferenceId] = useState<number | null>(null);

  useEffect(() => {
    if (!preselectedEventType) return;
    setForm((prev) => ({
      ...prev,
      eventType: resolveEventOption(preselectedEventType),
      cateringRequirements: preselectedEventType.toLowerCase().includes('catering')
        ? 'Interested in Wedding / Event Catering & Buffet Arrangements'
        : prev.cateringRequirements,
    }));
  }, [preselectedEventType]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    const waDigits = form.whatsapp.replace(/\D/g, '');
    if (waDigits.length < 10) {
      nextErrors.whatsapp = 'Please enter a valid WhatsApp number.';
    }
    if (!form.eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }
    if (!form.eventDate) {
      nextErrors.eventDate = 'Please choose your tentative event date.';
    }
    if (!form.guestCount.trim() || Number(form.guestCount) <= 0) {
      nextErrors.guestCount = 'Please enter the expected number of guests.';
    }
    if (!form.venue.trim()) {
      nextErrors.venue = 'Please specify the event venue or Karachi neighborhood.';
    }
    if (!form.decorationRequirements.trim() && !form.cateringRequirements.trim()) {
      nextErrors.decorationRequirements =
        'Please describe your decoration and/or catering requirements.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryText = (data: FormState, refId?: number | null) => {
    return [
      'Assalam-o-Alaikum Gulshan Decorators & Caterers,',
      refId
        ? `I have submitted Event Quote Request #${refId} with the following details:`
        : 'I would like to request an event quotation with the following details:',
      '',
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `WhatsApp: ${data.whatsapp.trim()}`,
      `Event Type: ${data.eventType}`,
      `Event Date: ${data.eventDate}`,
      `Expected Guests: ${data.guestCount}`,
      `Venue / Location: ${data.venue.trim()}`,
      `Decoration Requirements: ${data.decorationRequirements.trim() || 'To be discussed'}`,
      `Catering Requirements: ${data.cateringRequirements.trim() || 'To be discussed'}`,
      `Estimated Budget Preference: ${data.estimatedBudget || 'To be discussed'}`,
      `Additional Message: ${data.message.trim() || 'None'}`,
    ].join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    let recordId: number | null = null;

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          guestCount: Number(form.guestCount),
        }),
      });
      if (response.ok) {
        const result = await response.json();
        if (typeof result.id === 'number') {
          recordId = result.id;
        }
      }
    } catch {
      // Fallback gracefully to WhatsApp summary if offline or DB unconfigured
    } finally {
      setSubmitting(false);
    }

    setSavedReferenceId(recordId);
    setSubmittedMessage(buildSummaryText(form, recordId));
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  if (submittedMessage) {
    const whatsappHref = buildWhatsAppLink(submittedMessage);

    return (
      <div className="rounded-sm border border-[#C9A45C]/40 bg-[#FFF9F0] p-6 sm:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#541B2B]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#541B2B] sm:text-3xl">
              {savedReferenceId
                ? `Enquiry #${savedReferenceId} Recorded`
                : 'Your Event Enquiry Is Ready'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#252020]/80">
              Thank you, <span className="font-semibold text-[#252020]">{form.fullName}</span>.
              {savedReferenceId
                ? ' Your booking enquiry has been saved to our database. Tap below to also send it directly to our WhatsApp desk for immediate confirmation.'
                : ' Send your prepared quotation summary directly to our WhatsApp desk so our team can confirm availability, menu options, and custom pricing.'}
            </p>
          </div>
        </div>

        <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-sm border border-[#EDE2D2] bg-[#EDE2D2]/40 p-4 font-sans text-xs leading-relaxed text-[#252020]">
          {submittedMessage}
        </pre>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#25D366] px-6 py-3 text-xs font-semibold tracking-wider text-[#111B21] uppercase transition-colors hover:bg-[#20bd5a]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </a>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#541B2B]/30 px-5 py-3 text-xs font-semibold tracking-wider text-[#541B2B] uppercase transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedMessage(null);
              setSavedReferenceId(null);
              setForm(INITIAL_STATE);
            }}
            className="inline-flex min-h-[44px] items-center px-4 py-2 text-xs font-medium text-[#252020]/70 underline-offset-4 hover:text-[#541B2B] hover:underline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full rounded-sm border bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#252020] placeholder:text-[#252020]/45 transition-colors focus:border-[#541B2B] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-fullname" className="block text-xs font-semibold text-[#252020]">
            Full Name <span className="text-[#541B2B]">*</span>
          </label>
          <input
            id="booking-fullname"
            type="text"
            value={form.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            placeholder="e.g. Tariq Mahmood"
            className={`${inputBase} ${errors.fullName ? 'border-red-700' : 'border-[#EDE2D2]'}`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="booking-phone" className="block text-xs font-semibold text-[#252020]">
            Phone Number <span className="text-[#541B2B]">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            placeholder="+92 3XX XXXXXXX"
            className={`${inputBase} tabular-nums ${
              errors.phone ? 'border-red-700' : 'border-[#EDE2D2]'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="booking-whatsapp" className="block text-xs font-semibold text-[#252020]">
            WhatsApp Number <span className="text-[#541B2B]">*</span>
          </label>
          <input
            id="booking-whatsapp"
            type="tel"
            value={form.whatsapp}
            onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
            placeholder="+92 3XX XXXXXXX"
            className={`${inputBase} tabular-nums ${
              errors.whatsapp ? 'border-red-700' : 'border-[#EDE2D2]'
            }`}
          />
          {errors.whatsapp && <p className="mt-1 text-xs text-red-700">{errors.whatsapp}</p>}
        </div>

        <div>
          <label htmlFor="booking-event-type" className="block text-xs font-semibold text-[#252020]">
            Event Type <span className="text-[#541B2B]">*</span>
          </label>
          <select
            id="booking-event-type"
            value={form.eventType}
            onChange={(e) => handleFieldChange('eventType', e.target.value)}
            className={`${inputBase} ${errors.eventType ? 'border-red-700' : 'border-[#EDE2D2]'}`}
          >
            {EVENT_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.eventType && <p className="mt-1 text-xs text-red-700">{errors.eventType}</p>}
        </div>

        <div>
          <label htmlFor="booking-date" className="block text-xs font-semibold text-[#252020]">
            Event Date <span className="text-[#541B2B]">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            value={form.eventDate}
            onChange={(e) => handleFieldChange('eventDate', e.target.value)}
            className={`${inputBase} tabular-nums ${
              errors.eventDate ? 'border-red-700' : 'border-[#EDE2D2]'
            }`}
          />
          {errors.eventDate && <p className="mt-1 text-xs text-red-700">{errors.eventDate}</p>}
        </div>

        <div>
          <label htmlFor="booking-guests" className="block text-xs font-semibold text-[#252020]">
            Expected Number of Guests <span className="text-[#541B2B]">*</span>
          </label>
          <input
            id="booking-guests"
            type="number"
            min={1}
            value={form.guestCount}
            onChange={(e) => handleFieldChange('guestCount', e.target.value)}
            placeholder="e.g. 350"
            className={`${inputBase} tabular-nums ${
              errors.guestCount ? 'border-red-700' : 'border-[#EDE2D2]'
            }`}
          />
          {errors.guestCount && <p className="mt-1 text-xs text-red-700">{errors.guestCount}</p>}
        </div>

        <div>
          <label htmlFor="booking-venue" className="block text-xs font-semibold text-[#252020]">
            Event Venue / Location <span className="text-[#541B2B]">*</span>
          </label>
          <input
            id="booking-venue"
            type="text"
            value={form.venue}
            onChange={(e) => handleFieldChange('venue', e.target.value)}
            placeholder="Banquet hall, lawn, or area in Karachi"
            className={`${inputBase} ${errors.venue ? 'border-red-700' : 'border-[#EDE2D2]'}`}
          />
          {errors.venue && <p className="mt-1 text-xs text-red-700">{errors.venue}</p>}
        </div>

        <div>
          <label htmlFor="booking-budget" className="block text-xs font-semibold text-[#252020]">
            Estimated Budget Preference
          </label>
          <select
            id="booking-budget"
            value={form.estimatedBudget}
            onChange={(e) => handleFieldChange('estimatedBudget', e.target.value)}
            className={`${inputBase} border-[#EDE2D2]`}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-decoration"
            className="block text-xs font-semibold text-[#252020]"
          >
            Decoration Requirements
          </label>
          <textarea
            id="booking-decoration"
            rows={3}
            value={form.decorationRequirements}
            onChange={(e) => handleFieldChange('decorationRequirements', e.target.value)}
            placeholder="Stage theme, floral colors, entrance walkway, seating setup..."
            className={`${inputBase} ${
              errors.decorationRequirements ? 'border-red-700' : 'border-[#EDE2D2]'
            }`}
          />
          {errors.decorationRequirements && (
            <p className="mt-1 text-xs text-red-700">{errors.decorationRequirements}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-catering" className="block text-xs font-semibold text-[#252020]">
            Catering Requirements
          </label>
          <textarea
            id="booking-catering"
            rows={3}
            value={form.cateringRequirements}
            onChange={(e) => handleFieldChange('cateringRequirements', e.target.value)}
            placeholder="Buffet style, biryani/pulao, live BBQ, curries, dessert preferences..."
            className={`${inputBase} border-[#EDE2D2]`}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-message" className="block text-xs font-semibold text-[#252020]">
            Additional Message
          </label>
          <textarea
            id="booking-message"
            rows={3}
            value={form.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            placeholder="Any timing details, special family requests, or questions for our team..."
            className={`${inputBase} border-[#EDE2D2]`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#EDE2D2] pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#252020]/70">
          Availability, custom menus, and final quotes are confirmed directly with our Karachi
          coordination desk.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#541B2B] px-7 py-3 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#3B101C] disabled:opacity-60 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
        >
          <Send className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
          <span>{submitting ? 'Submitting...' : 'Request Your Event Quote'}</span>
        </button>
      </div>
    </form>
  );
}
