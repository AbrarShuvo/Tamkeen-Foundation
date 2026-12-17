'use client';

import { useState, type FormEvent } from 'react';
import { siteCopy } from '@/lib/site-copy';
import { admissionFormMode } from '@/lib/site-data';
import type { Language } from '@/lib/translations';

type Field = { key: string; label: string; required?: boolean; type?: string; rows?: number };

export default function InquiryForm({ lang, kind }: { lang: Language; kind: 'admission' | 'contact' }) {
  const t = siteCopy[lang].form;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const isAdmission = kind === 'admission';
  const fields: Field[] = isAdmission ? [
    { key: 'studentName', label: t.studentName, required: true },
    { key: 'guardianName', label: t.guardianName, required: true },
    { key: 'phone', label: t.phone, required: true, type: 'tel' },
    { key: 'email', label: t.email, type: 'email' },
    { key: 'campus', label: t.campus },
    { key: 'program', label: t.program },
    { key: 'message', label: t.message, rows: 4 },
  ] : [
    { key: 'name', label: t.name, required: true },
    { key: 'phone', label: t.phone, required: true, type: 'tel' },
    { key: 'email', label: t.email, type: 'email' },
    { key: 'subject', label: t.subject, required: true },
    { key: 'message', label: t.message, required: true, rows: 4 },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      const control = form.elements.namedItem(field.key);
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) continue;
      if (field.required && !control.value.trim()) nextErrors[field.key] = t.required;
      else if (field.key === 'phone' && control.value && !/^\+?[0-9()\s.-]{7,20}$/.test(control.value)) nextErrors[field.key] = t.phoneError;
      else if (field.key === 'email' && control.value && !control.validity.valid) nextErrors[field.key] = t.emailError;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setStatus('sending');
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    // Demo mode validates locally and intentionally sends or stores nothing.
    if (admissionFormMode !== 'demo') return;
    setStatus('success');
  }

  const inputClass = 'mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 font-bengali text-sm text-stone-900 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15';
  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
      <p className="mb-5 rounded-xl bg-amber-50 px-4 py-3 font-bengali text-xs leading-6 text-amber-950" role="note">{t.demo}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className={field.rows ? 'sm:col-span-2' : ''}>
            <label htmlFor={`${kind}-${field.key}`} className="font-bengali text-sm font-semibold text-stone-800">
              {field.label}{field.required ? <span aria-hidden="true" className="text-red-700"> *</span> : null}
            </label>
            {field.rows ? (
              <textarea id={`${kind}-${field.key}`} name={field.key} rows={field.rows} required={field.required} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `${kind}-${field.key}-error` : undefined} className={inputClass} />
            ) : (
              <input id={`${kind}-${field.key}`} name={field.key} type={field.type ?? 'text'} required={field.required} autoComplete={field.key === 'phone' ? 'tel' : field.key === 'email' ? 'email' : 'off'} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `${kind}-${field.key}-error` : undefined} className={inputClass} />
            )}
            {errors[field.key] ? <p id={`${kind}-${field.key}-error`} className="mt-1 font-bengali text-xs text-red-700">{errors[field.key]}</p> : null}
          </div>
        ))}
      </div>
      <button type="submit" disabled={status === 'sending'} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-950 px-5 py-3 font-bengali text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-wait disabled:opacity-70">
        {status === 'sending' ? t.submitting : t.submit}
      </button>
      <p aria-live="polite" className="mt-4 font-bengali text-sm leading-6 text-emerald-900">
        {status === 'success' ? t.success : Object.keys(errors).length ? t.error : ''}
      </p>
    </form>
  );
}
