"use client";

import { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { whatsapp } from "@/lib/site";
import { intakeSteps, validateIntakePayload, type IntakeField, type IntakePayload } from "@/lib/clientIntake";

const initialPayload = intakeSteps.reduce<IntakePayload>((payload, step) => {
  step.fields.forEach((field) => {
    payload[field.name] = field.type === "checkbox-group" ? [] : field.type === "checkbox" ? false : "";
  });
  return payload;
}, {});

function getStepErrors(stepIndex: number, errors: Record<string, string>) {
  const fields = intakeSteps[stepIndex].fields.map((field) => field.name);
  return fields.filter((name) => errors[name]);
}

function valueToPreview(value: string | string[] | boolean | undefined) {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "Not provided";
  if (typeof value === "boolean") return value ? "Confirmed" : "Not confirmed";
  return value || "Not provided";
}

/** Back to the start of the form, not the page banner. */
function scrollToForm() {
  document.getElementById("intake-form")?.scrollIntoView({ behavior: "smooth" });
}

export default function ClientIntakeForm() {
  const [stepIndex, setStepIndex] = useState(0);
  const [payload, setPayload] = useState<IntakePayload>(initialPayload);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const activeStep = intakeSteps[stepIndex];
  const isReview = stepIndex === intakeSteps.length;
  const progress = Math.round(((Math.min(stepIndex + 1, intakeSteps.length)) / intakeSteps.length) * 100);

  const completedSteps = useMemo(
    () =>
      intakeSteps.map((_, index) => {
        const validation = validateIntakePayload(payload);
        return getStepErrors(index, validation.errors).length === 0;
      }),
    [payload],
  );

  function updateField(name: string, value: string | string[] | boolean) {
    setPayload((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function validateCurrentStep() {
    const validation = validateIntakePayload(payload);
    const stepErrors = isReview
      ? validation.errors
      : Object.fromEntries(
          Object.entries(validation.errors).filter(([name]) =>
            activeStep.fields.some((field) => field.name === name),
          ),
        );

    setErrors((current) => ({ ...current, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }

  function goNext() {
    if (!validateCurrentStep()) return;
    setStepIndex((current) => Math.min(current + 1, intakeSteps.length));
    scrollToForm();
  }

  function goBack() {
    setStepIndex((current) => Math.max(current - 1, 0));
    scrollToForm();
  }

  async function submitForm() {
    const validation = validateIntakePayload(payload);
    setErrors(validation.errors);
    if (!validation.valid) {
      const firstInvalidStep = intakeSteps.findIndex((step) =>
        step.fields.some((field) => validation.errors[field.name]),
      );
      setStepIndex(firstInvalidStep >= 0 ? firstInvalidStep : 0);
      return;
    }

    setSubmitState("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/client-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, companyWebsite: "" }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; errors?: Record<string, string> };

      if (!response.ok || !data.ok) {
        setSubmitState("error");
        setServerMessage(data.message || "Something went wrong while submitting your intake form.");
        if (data.errors) setErrors(data.errors);
        return;
      }

      setSubmitState("success");
      setServerMessage(data.message || "Your intake form has been submitted.");
      scrollToForm();
    } catch {
      setSubmitState("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  }

  if (submitState === "success") {
    return (
      <section className="px-[5%] py-12 sm:py-16">
        <div className="mx-auto max-w-[860px] rounded-2xl bg-coal p-8 text-center sm:p-12">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-orange text-black">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="mb-4 head">
            Intake submitted
          </h2>
          <p className="mx-auto max-w-[620px] text-base leading-7 text-ash">
            {serverMessage} A MouseTech project lead will review your goals, content needs, timeline, and budget before reaching out.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
              Message on WhatsApp
            </a>
            <a href="/" className={buttonClass("secondary")}>
              Back to homepage
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section data-focus className="pb-32 sm:py-16 lg:py-20">
      <div className="shell grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10 lg:gap-14">
        <aside className="max-lg:sticky max-lg:top-0 max-lg:z-30 max-lg:-mx-5 sm:max-lg:-mx-8 lg:sticky lg:top-28 lg:self-start">
          <div className="bg-coal px-2 pb-4 pt-3 lg:rounded-2xl lg:p-5">
            <div className="mb-3 flex items-baseline justify-between px-3">
                <p className="font-extrabold"><span className="max-lg:hidden">Progress</span><span className="lg:hidden">{isReview ? "Review" : `Step ${stepIndex + 1} of ${intakeSteps.length}`}</span></p>
                <p className="text-ash">{progress}% complete</p>
            </div>
            <div className="mb-1 h-2 overflow-hidden rounded-full bg-black">
              <div className="h-full rounded-full bg-orange transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <div className="hidden space-y-1 lg:block">
              {intakeSteps.map((step, index) => {
                const active = index === stepIndex;
                const done = completedSteps[index] && index < stepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      setStepIndex(index);
                      scrollToForm();
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      active ? "bg-orange text-black" : "text-bone hover:bg-coal"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border text-xs font-semibold ${
                        active ? "border-black bg-black text-bone" : done ? "border-orange bg-orange text-black" : "border-edge bg-black text-ash"
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                    </span>
                    <span className="text-base font-bold">{step.title}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  if (validateCurrentStep()) setStepIndex(intakeSteps.length);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  isReview ? "bg-orange text-black" : "text-bone hover:bg-coal"
                }`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded-lg border text-xs font-semibold ${isReview ? "border-black bg-black text-bone" : "border-edge bg-black text-ash"}`}>
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-base font-bold">Review & submit</span>
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {isReview ? (
            <ReviewStep payload={payload} onEdit={(index) => setStepIndex(index)} />
          ) : (
            <>
              <div className="mb-8 border-b border-edge pb-6">
                <p className="mb-2 font-bold text-ash max-lg:hidden">
                  Step {stepIndex + 1} of {intakeSteps.length}
                </p>
                <h2 className="mb-3 head">
                  {activeStep.title}
                </h2>
                <p className="max-w-[680px] text-base leading-7 text-ash">{activeStep.description}</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {activeStep.fields.map((field) => (
                  <FieldControl
                    key={field.name}
                    field={field}
                    value={payload[field.name]}
                    error={errors[field.name]}
                    onChange={(value) => updateField(field.name, value)}
                  />
                ))}
              </div>
            </>
          )}

          <input
            type="text"
            value=""
            onChange={() => undefined}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            name="companyWebsite"
            aria-hidden="true"
          />

          {submitState === "error" && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">{serverMessage}</div>
          )}

          <div className="fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-edge bg-black/95 px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:static lg:mt-8 lg:justify-between lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-6 max-lg:[&>*:last-child]:flex-1">
            <button
              type="button"
              onClick={goBack}
              disabled={stepIndex === 0 || submitState === "submitting"}
              className={buttonClass("secondary")}
            >
              Back
            </button>

            {isReview ? (
              <button
                type="button"
                onClick={submitForm}
                disabled={submitState === "submitting"}
                className={buttonClass("primary")}
              >
                {submitState === "submitting" ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                {submitState === "submitting" ? "Submitting..." : "Submit intake"}
              </button>
            ) : (
              <button
                type="button"
                onClick={goNext}
                className={buttonClass("primary")}
              >
                Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldControl({
  field,
  value,
  error,
  onChange,
}: {
  field: IntakeField;
  value: string | string[] | boolean | undefined;
  error?: string;
  onChange: (value: string | string[] | boolean) => void;
}) {
  const fieldId = `intake-${field.name}`;
  const baseClass =
    "mt-2 w-full rounded-lg border-2 bg-black px-4 py-3 text-base text-bone transition-colors placeholder:text-ash focus:border-orange";
  const borderClass = error ? "border-red-300" : "border-edge";
  const wide = field.type === "textarea" || field.type === "checkbox-group" || field.type === "checkbox";

  return (
    <div className={wide ? "md:col-span-2" : undefined}>
      {field.type === "checkbox" ? (
        <label htmlFor={fieldId} className={`flex items-start gap-3 rounded-lg border p-4 ${error ? "border-red-300 bg-red-50" : "border-edge bg-coal"}`}>
          <input
            id={fieldId}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            type="checkbox"
            checked={value === true}
            onChange={(event) => onChange(event.target.checked)}
            className="mt-1 h-5 w-5 flex-shrink-0 rounded accent-orange border-gray-300 text-bone focus:ring-orange"
          />
          <span className="text-base font-bold leading-6 text-bone">
            {field.label}
            {field.required && <span className="text-orange"> *</span>}
          </span>
        </label>
      ) : (
        <>
          <label htmlFor={fieldId} className="text-base font-extrabold text-bone">
            {field.label}
            {field.required && <span className="text-orange"> *</span>}
          </label>
          {field.type === "textarea" && (
            <textarea
              id={fieldId}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${fieldId}-error` : undefined}
              value={(value as string) || ""}
              onChange={(event) => onChange(event.target.value)}
              placeholder={field.placeholder}
              rows={5}
              className={`${baseClass} ${borderClass} resize-y leading-6`}
            />
          )}
          {field.type === "select" && (
            <select
              id={fieldId}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${fieldId}-error` : undefined}
              value={(value as string) || ""}
              onChange={(event) => onChange(event.target.value)}
              className={`${baseClass} ${borderClass}`}
            >
              <option value="">Select an option</option>
              {field.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
          {field.type === "checkbox-group" && (
            <div className={`mt-2 grid grid-cols-2 gap-2 rounded-lg border p-2 sm:p-3 ${error ? "border-red-300 bg-red-50" : "border-edge bg-coal"}`}>
              {field.options?.map((option) => {
                const selected = Array.isArray(value) && value.includes(option);
                return (
                  <label key={option} className="flex min-h-[48px] items-center gap-3 rounded-lg bg-black px-3 py-2 text-base font-bold text-bone">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={(event) => {
                        const current = Array.isArray(value) ? value : [];
                        onChange(event.target.checked ? [...current, option] : current.filter((item) => item !== option));
                      }}
                      className="h-5 w-5 flex-shrink-0 rounded accent-orange border-gray-300 text-bone focus:ring-orange"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          )}
          {!["textarea", "select", "checkbox-group"].includes(field.type) && (
            <input
              id={fieldId}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${fieldId}-error` : undefined}
              type={field.type === "date" ? "text" : field.type}
              inputMode={field.type === "date" ? "numeric" : undefined}
              value={(value as string) || ""}
              onChange={(event) => onChange(event.target.value)}
              placeholder={field.placeholder || (field.type === "date" ? "YYYY-MM-DD or preferred date" : undefined)}
              className={`${baseClass} ${borderClass}`}
            />
          )}
        </>
      )}
      {field.helpText && <p className="mt-2 text-[0.95rem] leading-normal text-ash">{field.helpText}</p>}
      {error && <p id={`${fieldId}-error`} className="mt-2 font-bold text-[#ff8a73]">{error}</p>}
    </div>
  );
}

function ReviewStep({ payload, onEdit }: { payload: IntakePayload; onEdit: (stepIndex: number) => void }) {
  return (
    <div>
      <div className="mb-8 border-b border-edge pb-6">
        <h2 className="mb-3 head">
          Review & submit
        </h2>
        <p className="max-w-[680px] text-base leading-7 text-ash">
          Check the details below before sending them to MouseTech. You can jump back to any section if something needs a quick edit.
        </p>
      </div>

      <div className="space-y-6">
        {intakeSteps.map((step, index) => (
          <section key={step.id} className="rounded-lg border border-edge">
            <div className="flex items-center justify-between gap-4 border-b border-edge px-4 py-3">
              <h3 className="text-base font-semibold text-bone">{step.title}</h3>
              <button type="button" onClick={() => onEdit(index)} className="rounded-lg border border-edge px-4 py-1.5 text-base font-bold text-orange transition-colors hover:border-orange">
                Edit
              </button>
            </div>
            <dl className="grid gap-0 md:grid-cols-2">
              {step.fields.map((field) => (
                <div key={field.name} className="border-b border-edge px-4 py-3 last:border-b-0 md:last:border-b md:[&:nth-last-child(-n+2)]:border-b-0">
                  <dt className="font-extrabold text-bone">{field.label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap text-ash [overflow-wrap:anywhere]">{valueToPreview(payload[field.name])}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
