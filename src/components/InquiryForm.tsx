'use client';

import { MessageCircle, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { departments, pick } from '@/lib/brand-content';
import { formAccessKey, whatsappLink } from '@/lib/contact-settings';
import { siteCopy } from '@/lib/site-copy';
import { publicCampuses } from '@/lib/site-data';
import type { Language } from '@/lib/translations';

type Field = { key: string; label: string; required?: boolean; type?: string; rows?: number; options?: string[] };
type Status = 'idle' | 'sending' | 'success' | 'failed' | 'whatsapp';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

export default function InquiryForm({ lang, kind }: { lang: Language; kind: 'admission' | 'contact' }) {
  const t = siteCopy[lang].form;
  const bn = lang === 'bn';
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const isAdmission = kind === 'admission';
  const fields: Field[] = isAdmission ? [
    { key: 'studentName', label: t.studentName, required: true },
    { key: 'guardianName', label: t.guardianName, required: true },
    { key: 'phone', label: t.phone, required: true, type: 'tel' },
    { key: 'email', label: t.email, type: 'email' },
    { key: 'campus', label: t.campus, options: [...publicCampuses.map((campus) => (bn ? campus.name : campus.nameEn)), t.notSure] },
    { key: 'program', label: t.program, options: [...departments.items.map((item) => pick(item.title, lang)), t.notSure] },
    { key: 'message', label: t.message, rows: 4 },
  ] : [
    { key: 'name', label: t.name, required: true },
    { key: 'phone', label: t.phone, required: true, type: 'tel' },
    { key: 'email', label: t.email, type: 'email' },
    { key: 'subject', label: t.subject, required: true },
    { key: 'message', label: t.message, required: true, rows: 4 },
  ];

  const validate = (form: HTMLFormElement) => {
    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      const control = form.elements.namedItem(field.key);
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement)) continue;
      const value = control.value.trim();
      if (field.required && !value) nextErrors[field.key] = t.required;
      else if (field.key === 'phone' && value && !/^\+?[0-9()\s.-]{7,20}$/.test(value)) nextErrors[field.key] = t.phoneError;
      else if (field.key === 'email' && value && !control.validity.valid) nextErrors[field.key] = t.emailError;
    }
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };

  const readValues = (form: HTMLFormElement) => {
    const data = new FormData(form);
    return fields
      .map((field) => ({ label: field.label, value: String(data.get(field.key) ?? '').trim() }))
      .filter((entry) => entry.value);
  };

  const subjectLine = isAdmission ? 'Admission enquiry from the website' : 'Message from the website';

  const sendOnWhatsApp = (form: HTMLFormElement) => {
    if (!validate(form)) return;
    const heading = bn ? (isAdmission ? 'ভর্তি সংক্রান্ত জিজ্ঞাসা (ওয়েবসাইট থেকে)' : 'ওয়েবসাইট থেকে বার্তা') : subjectLine;
    const text = [heading, ...readValues(form).map((entry) => `${entry.label}: ${entry.value}`)].join('\n');
    window.open(whatsappLink(text), '_blank', 'noopener');
    setStatus('whatsapp');
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!formAccessKey) {
      sendOnWhatsApp(form);
      return;
    }
    if (!validate(form)) return;

    setStatus('sending');
    const data = new FormData(form);
    const payload: Record<string, string | boolean> = {
      access_key: formAccessKey,
      subject: subjectLine,
      from_name: 'Tamkeen Model Madrasa website',
      botcheck: data.get('botcheck') === 'on',
    };
    const email = String(data.get('email') ?? '').trim();
    if (email) payload.email = email;
    for (const entry of readValues(form)) payload[entry.label] = entry.value;

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result: unknown = await response.json().catch(() => null);
      const ok = response.ok && typeof result === 'object' && result !== null && 'success' in result && result.success === true;
      if (!ok) throw new Error('send failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('failed');
    }
  }

  const inputClass = 'mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2 font-bengali text-sm text-ink outline-none transition-[border-color,box-shadow] focus:border-emerald focus:ring-2 focus:ring-emerald/15';
  const describedBy = (key: string) => (errors[key] ? `${kind}-${key}-error` : undefined);
  const statusText: Record<Status, string> = {
    idle: Object.keys(errors).length ? t.error : '',
    sending: '',
    success: t.success,
    failed: t.sendError,
    whatsapp: t.whatsappOpened,
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-[1.6rem] border border-line bg-white p-5 sm:p-7">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className={field.rows ? 'sm:col-span-2' : ''}>
            <label htmlFor={`${kind}-${field.key}`} className="font-bengali text-sm font-semibold text-ink">
              {field.label}{field.required ? <span aria-hidden="true" className="text-red-700"> *</span> : null}
            </label>
            {field.rows ? (
              <textarea id={`${kind}-${field.key}`} name={field.key} rows={field.rows} required={field.required} aria-invalid={Boolean(errors[field.key])} aria-describedby={describedBy(field.key)} className={inputClass} />
            ) : field.options ? (
              <select id={`${kind}-${field.key}`} name={field.key} defaultValue="" aria-describedby={describedBy(field.key)} className={inputClass}>
                <option value="">{t.choose}</option>
                {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : (
              <input id={`${kind}-${field.key}`} name={field.key} type={field.type ?? 'text'} required={field.required} autoComplete={field.key === 'phone' ? 'tel' : field.key === 'email' ? 'email' : 'off'} aria-invalid={Boolean(errors[field.key])} aria-describedby={describedBy(field.key)} className={inputClass} />
            )}
            {errors[field.key] ? <p id={`${kind}-${field.key}-error`} className="mt-1 font-bengali text-xs text-red-700">{errors[field.key]}</p> : null}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {formAccessKey ? (
          <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-deep px-5 py-3 font-bengali text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-emerald active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald disabled:cursor-wait disabled:opacity-70">
            <Send aria-hidden="true" className="h-4 w-4" />{status === 'sending' ? t.submitting : t.submit}
          </button>
        ) : null}
        <button
          type={formAccessKey ? 'button' : 'submit'}
          onClick={formAccessKey ? (event) => { const form = event.currentTarget.form; if (form) sendOnWhatsApp(form); } : undefined}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 font-bengali text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald ${formAccessKey ? 'bg-mint text-deep hover:bg-[#d4eadd]' : 'bg-deep text-white hover:bg-emerald'}`}
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />{t.submitWhatsApp}
        </button>
      </div>
      {formAccessKey ? null : <p className="mt-3 font-bengali text-xs text-muted">{t.whatsappNote}</p>}
      <p aria-live="polite" className={`mt-4 font-bengali text-sm leading-6 ${status === 'failed' ? 'text-red-700' : 'text-deep'}`}>{statusText[status]}</p>
    </form>
  );
}
