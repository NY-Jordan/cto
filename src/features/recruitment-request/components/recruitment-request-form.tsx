"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, m } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Icon } from "@/components/shared/icon";
import { DemoModeNotice, StatusPanel } from "@/components/shared/submission-status";
import { Button } from "@/components/ui/button";
import { Checkbox, describedBy, Field, Honeypot, Input, Select, Textarea } from "@/components/ui/form-field";
import { enabledSectors } from "@/content";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { serviceMode, type SubmissionResult } from "@/services/api-client";
import type { IconName, RecruitmentNeed } from "@/types/content";
import { NEED_PARAM, PREFILL_EVENT } from "../prefill";
import {
  companySizeOptions,
  needOptions,
  positionsOptions,
  recruitmentRequestSchema,
  stepFields,
  timelineOptions,
  TO_DEFINE,
  type RecruitmentRequest,
  type RecruitmentRequestInput,
} from "../schemas/recruitment-request.schema";
import { RecruitmentRequestService } from "../services/recruitment-request.service";

const steps = [
  { title: "Votre besoin", short: "Besoin" },
  { title: "Votre entreprise", short: "Entreprise" },
  { title: "Vos coordonnées", short: "Coordonnées" },
];

const needIcons: Record<RecruitmentNeed, IconName> = {
  "single-hire": "user",
  "multiple-hires": "users",
  executive: "crown",
  outsourcing: "workflow",
  "hr-support": "compass",
  other: "help",
};

const sectorOptions = [...enabledSectors.map((sector) => sector.label), "Autre secteur", TO_DEFINE];
const defaults: Partial<RecruitmentRequestInput> = { consent: false, website: "", message: "" };

export function RecruitmentRequestForm() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const started = useRef(false);
  const submitted = useRef(false);
  const stepRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<RecruitmentRequestInput, unknown, RecruitmentRequest>({
    resolver: zodResolver(recruitmentRequestSchema),
    mode: "onTouched",
    defaultValues: defaults,
  });

  const selectedNeed = useWatch({ control, name: "need" });

  const markStarted = useCallback((source: string) => {
    if (started.current) return;
    started.current = true;
    track("recruitment_form_open", { source });
  }, []);

  // Pré-sélection depuis un CTA (?besoin=… ou événement interne).
  useEffect(() => {
    const apply = (need: string | null) => {
      if (need && needOptions.some((option) => option.value === need)) {
        setValue("need", need as RecruitmentNeed, { shouldValidate: true });
        markStarted("cta-prefill");
      }
    };
    apply(new URLSearchParams(window.location.search).get(NEED_PARAM));
    const onPrefill = (event: Event) => {
      apply((event as CustomEvent<RecruitmentNeed>).detail);
      setStep(0);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [setValue, markStarted]);

  // Abandon : formulaire commencé puis page quittée sans envoi.
  useEffect(() => {
    const onLeave = () => {
      if (started.current && !submitted.current) track("recruitment_form_abandon", { last_step: stepRef.current + 1 });
    };
    window.addEventListener("pagehide", onLeave);
    return () => window.removeEventListener("pagehide", onLeave);
  }, []);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    stepRef.current = next;
    track("recruitment_form_step", { step: next + 1, step_name: steps[next].short });
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      const top = containerRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const next = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) goTo(step + 1);
  };

  const onSubmit = async (data: RecruitmentRequest) => {
    const outcome = await RecruitmentRequestService.submit(data);
    if (outcome.status === "error" && outcome.fieldErrors) {
      for (const [field, message] of Object.entries(outcome.fieldErrors)) setError(field as keyof RecruitmentRequestInput, { message });
    }
    if (outcome.status !== "error") {
      submitted.current = true;
      track("recruitment_request_submitted", { need: data.need, mode: outcome.status === "demo" ? "demo" : "api" });
    }
    setResult(outcome);
  };

  const restart = () => {
    reset(defaults);
    setResult(null);
    submitted.current = false;
    started.current = false;
    setStep(0);
    stepRef.current = 0;
  };

  if (result && result.status !== "error") {
    return result.status === "success" ? (
      <StatusPanel kind="success" title="Votre demande a bien été transmise" action={<Button variant="secondary" className="self-start" onClick={restart}>Nouvelle demande</Button>}>
        <p>Merci pour votre confiance. Un consultant CTO prendra connaissance de votre besoin et reviendra vers vous pour convenir d&apos;un premier échange.</p>
        {result.reference && <p className="mt-2 font-mono text-sm">Référence : {result.reference}</p>}
      </StatusPanel>
    ) : (
      <StatusPanel kind="demo" title="Demande non transmise — mode démonstration" action={<Button variant="secondary" className="self-start" onClick={restart}>Revenir au formulaire</Button>}>
        <p>
          Votre demande est complète et valide, mais aucun service de réception n&apos;est encore connecté à ce site. Les informations
          saisies n&apos;ont été ni envoyées ni enregistrées.
        </p>
      </StatusPanel>
    );
  }

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div ref={containerRef} className="scroll-mt-28">
      {/* Progression */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
            Étape {step + 1} sur {steps.length}
          </p>
          <ol className="hidden gap-6 sm:flex" aria-label="Étapes du formulaire">
            {steps.map((item, index) => (
              <li
                key={item.short}
                aria-current={index === step ? "step" : undefined}
                className={cn("flex items-center gap-2 text-xs font-semibold", index <= step ? "text-navy-900" : "text-muted/70")}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center border text-[0.65rem]",
                    index < step ? "border-brand bg-brand text-white" : index === step ? "border-navy-900" : "border-line",
                  )}
                >
                  {index < step ? <Check className="h-3 w-3" aria-hidden /> : index + 1}
                </span>
                {item.short}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-4 h-[3px] bg-line" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step + 1} aria-label="Progression du formulaire">
          <m.div className="h-full bg-brand" initial={false} animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
        </div>
      </div>

      {serviceMode === "demo" && <DemoModeNotice className="mb-8" />}

      <form
        onSubmit={(event) => void handleSubmit(onSubmit)(event)}
        onFocus={() => markStarted("formulaire")}
        noValidate
        className="relative"
      >
        <h3 ref={headingRef} tabIndex={-1} className="text-subtitle font-bold text-navy-900 focus:outline-none">
          {steps[step].title}
        </h3>

        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <m.div
            key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            {step === 0 && (
              <fieldset>
                <legend className="mb-5 text-sm text-muted">Quel est votre besoin principal ?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {needOptions.map((option) => {
                    const checked = selectedNeed === option.value;
                    return (
                      <label
                        key={option.value}
                        className={cn(
                          "group relative flex cursor-pointer items-start gap-4 border p-4 transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/30",
                          checked ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-navy-900/40",
                        )}
                      >
                        <input type="radio" value={option.value} className="sr-only" {...register("need", { onChange: () => clearErrors("need") })} />
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center transition-colors",
                            checked ? "bg-brand text-white" : "bg-mist text-navy-900 group-hover:bg-brand-soft",
                          )}
                        >
                          <Icon name={needIcons[option.value]} className="h-5 w-5" />
                        </span>
                        <span className="flex flex-col pr-5">
                          <span className="text-[0.95rem] font-semibold leading-snug text-navy-900">{option.label}</span>
                          <span className="mt-1 text-xs text-muted">{option.hint}</span>
                        </span>
                        {checked && <Check className="absolute top-4 right-4 h-4 w-4 text-brand" aria-hidden />}
                      </label>
                    );
                  })}
                </div>
                {errors.need && (
                  <p role="alert" className="mt-4 text-xs font-medium text-danger">
                    {errors.need.message}
                  </p>
                )}
              </fieldset>
            )}

            {step === 1 && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="r-company" label="Nom de l'entreprise" error={errors.companyName?.message} className="sm:col-span-2">
                  <Input id="r-company" autoComplete="organization" aria-invalid={Boolean(errors.companyName)} aria-describedby={describedBy("r-company", errors.companyName?.message)} {...register("companyName")} />
                </Field>
                <Field id="r-sector" label="Secteur d'activité" error={errors.sector?.message}>
                  <Select id="r-sector" options={sectorOptions} placeholder="Sélectionner" aria-invalid={Boolean(errors.sector)} aria-describedby={describedBy("r-sector", errors.sector?.message)} {...register("sector")} />
                </Field>
                <Field id="r-size" label="Taille de l'entreprise" error={errors.companySize?.message}>
                  <Select id="r-size" options={companySizeOptions} placeholder="Sélectionner" aria-invalid={Boolean(errors.companySize)} aria-describedby={describedBy("r-size", errors.companySize?.message)} {...register("companySize")} />
                </Field>
                <Field id="r-city" label="Ville" error={errors.city?.message}>
                  <Input id="r-city" autoComplete="address-level2" placeholder="Douala, Yaoundé…" aria-invalid={Boolean(errors.city)} aria-describedby={describedBy("r-city", errors.city?.message)} {...register("city")} />
                </Field>
                <Field id="r-positions" label="Nombre de postes à pourvoir" error={errors.positions?.message}>
                  <Select id="r-positions" options={positionsOptions} placeholder="Sélectionner" aria-invalid={Boolean(errors.positions)} aria-describedby={describedBy("r-positions", errors.positions?.message)} {...register("positions")} />
                </Field>
                <Field id="r-timeline" label="Délai de recrutement souhaité" error={errors.timeline?.message} className="sm:col-span-2" hint="Choisissez « À définir » si ce n'est pas encore arrêté.">
                  <Select id="r-timeline" options={timelineOptions} placeholder="Sélectionner" aria-invalid={Boolean(errors.timeline)} aria-describedby={describedBy("r-timeline", errors.timeline?.message, "hint")} {...register("timeline")} />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="r-name" label="Nom et prénom" error={errors.fullName?.message}>
                  <Input id="r-name" autoComplete="name" aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("r-name", errors.fullName?.message)} {...register("fullName")} />
                </Field>
                <Field id="r-role" label="Fonction" error={errors.jobTitle?.message}>
                  <Input id="r-role" autoComplete="organization-title" placeholder="Directeur général, DRH…" aria-invalid={Boolean(errors.jobTitle)} aria-describedby={describedBy("r-role", errors.jobTitle?.message)} {...register("jobTitle")} />
                </Field>
                <Field id="r-email" label="Email professionnel" error={errors.email?.message}>
                  <Input id="r-email" type="email" inputMode="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("r-email", errors.email?.message)} {...register("email")} />
                </Field>
                <Field id="r-phone" label="Numéro de téléphone" error={errors.phone?.message}>
                  <Input id="r-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+237" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("r-phone", errors.phone?.message)} {...register("phone")} />
                </Field>
                <Field id="r-message" label="Informations complémentaires" optional error={errors.message?.message} className="sm:col-span-2">
                  <Textarea id="r-message" rows={4} placeholder="Postes concernés, contexte, contraintes particulières…" {...register("message")} />
                </Field>
                <div className="sm:col-span-2">
                  <Checkbox
                    id="r-consent"
                    error={errors.consent?.message}
                    label={
                      <>
                        J&apos;accepte que CTO traite les informations transmises afin de répondre à ma demande, conformément à la{" "}
                        <Link href="/politique-de-confidentialite" className="font-semibold text-navy-900 underline underline-offset-2">
                          politique de confidentialité
                        </Link>
                        .
                      </>
                    }
                    {...register("consent")}
                  />
                </div>
                <Honeypot {...register("website")} />
              </div>
            )}
          </m.div>
        </AnimatePresence>

        {result?.status === "error" && (
          <div className="mt-8">
            <StatusPanel kind="error" title="Envoi impossible">
              <p>{result.message}</p>
            </StatusPanel>
          </div>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <Button type="button" variant="ghost" onClick={() => goTo(step - 1)} className="px-0 sm:px-0">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Retour
            </Button>
          ) : (
            <span className="text-xs text-muted">Environ 2 minutes · sans création de compte</span>
          )}
          {step < steps.length - 1 ? (
            <Button type="button" size="lg" onClick={next} trailingIcon={<ArrowRight className="h-4 w-4" />}>
              Continuer
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Envoi en cours…
                </>
              ) : (
                <>
                  Être contacté par un consultant <ArrowRight className="h-4 w-4" aria-hidden />
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
