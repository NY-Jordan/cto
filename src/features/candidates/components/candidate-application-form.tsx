"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Loader2, Upload, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { DemoModeNotice, StatusPanel } from "@/components/shared/submission-status";
import { Button } from "@/components/ui/button";
import { Checkbox, describedBy, Field, Honeypot, Input, Select, Textarea } from "@/components/ui/form-field";
import { APPLY_EVENT, type ApplyDetail } from "@/features/jobs/components/job-board";
import { track } from "@/lib/analytics";
import { serviceMode, type SubmissionResult } from "@/services/api-client";
import {
  candidateApplicationSchema,
  experienceOptions,
  MAX_CV_SIZE,
  professionalFieldOptions,
  type CandidateApplication,
  type CandidateApplicationInput,
} from "../schemas/candidate-application.schema";
import { CandidateApplicationService } from "../services/candidate-application.service";

export function CandidateApplicationForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [job, setJob] = useState<ApplyDetail | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CandidateApplicationInput, unknown, CandidateApplication>({
    resolver: zodResolver(candidateApplicationSchema),
    mode: "onTouched",
    defaultValues: { consent: false, website: "" },
  });

  const cv = useWatch({ control, name: "cv" });

  // Candidature à une offre précise depuis le tableau des offres.
  useEffect(() => {
    const onApply = (event: Event) => {
      const detail = (event as CustomEvent<ApplyDetail>).detail;
      setJob(detail);
      setValue("jobId", detail.jobId);
      setValue("desiredPosition", detail.title, { shouldValidate: true });
    };
    window.addEventListener(APPLY_EVENT, onApply);
    return () => window.removeEventListener(APPLY_EVENT, onApply);
  }, [setValue]);

  useEffect(() => {
    if (result) resultRef.current?.querySelector<HTMLElement>("[tabindex='-1']")?.focus();
  }, [result]);

  const onSubmit = async (data: CandidateApplication) => {
    const outcome = await CandidateApplicationService.submit(data);
    if (outcome.status === "error" && outcome.fieldErrors) {
      for (const [field, message] of Object.entries(outcome.fieldErrors)) {
        setError(field as keyof CandidateApplicationInput, { message });
      }
    }
    if (outcome.status !== "error") {
      track("application_submitted", { mode: outcome.status === "demo" ? "demo" : "api", has_job: Boolean(data.jobId) });
    }
    setResult(outcome);
  };

  const restart = () => {
    reset({ consent: false, website: "" });
    setJob(null);
    setResult(null);
  };

  if (result && result.status !== "error") {
    return (
      <div ref={resultRef}>
        {result.status === "success" ? (
          <StatusPanel
            kind="success"
            title="Votre candidature a bien été transmise"
            action={<Button variant="secondary" onClick={restart} className="self-start">Envoyer une autre candidature</Button>}
          >
            <p>
              Merci pour votre confiance. Votre profil rejoint le vivier de talents de CTO et pourra être étudié par nos consultants pour
              des missions présentes ou futures. Le dépôt d&apos;une candidature ne garantit pas l&apos;obtention d&apos;un emploi.
            </p>
            {result.reference && <p className="mt-2 font-mono text-sm">Référence : {result.reference}</p>}
          </StatusPanel>
        ) : (
          <StatusPanel
            kind="demo"
            title="Candidature non transmise — mode démonstration"
            action={<Button variant="secondary" onClick={restart} className="self-start">Revenir au formulaire</Button>}
          >
            <p>
              Le formulaire est valide, mais aucun service de réception n&apos;est encore connecté. Votre candidature et votre CV
              n&apos;ont été ni envoyés ni enregistrés.
            </p>
          </StatusPanel>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex flex-col gap-6" aria-describedby="candidate-form-note">
      {serviceMode === "demo" && <DemoModeNotice />}

      {job && (
        <div className="flex items-center justify-between gap-4 border-l-2 border-brand bg-brand-soft px-4 py-3 text-sm">
          <p>
            Candidature pour : <strong className="text-navy-900">{job.title}</strong>
          </p>
          <button
            type="button"
            onClick={() => {
              setJob(null);
              setValue("jobId", undefined);
            }}
            className="text-muted hover:text-navy-900"
            aria-label="Retirer l'offre sélectionnée"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="c-fullName" label="Nom et prénom" error={errors.fullName?.message} className="sm:col-span-2">
          <Input id="c-fullName" autoComplete="name" aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("c-fullName", errors.fullName?.message)} {...register("fullName")} />
        </Field>
        <Field id="c-email" label="Adresse email" error={errors.email?.message}>
          <Input id="c-email" type="email" autoComplete="email" inputMode="email" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("c-email", errors.email?.message)} {...register("email")} />
        </Field>
        <Field id="c-phone" label="Numéro de téléphone" error={errors.phone?.message}>
          <Input id="c-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+237" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("c-phone", errors.phone?.message)} {...register("phone")} />
        </Field>
        <Field id="c-city" label="Ville de résidence" error={errors.city?.message}>
          <Input id="c-city" autoComplete="address-level2" aria-invalid={Boolean(errors.city)} aria-describedby={describedBy("c-city", errors.city?.message)} {...register("city")} />
        </Field>
        <Field id="c-field" label="Domaine professionnel" error={errors.field?.message}>
          <Select id="c-field" options={professionalFieldOptions} placeholder="Sélectionner" aria-invalid={Boolean(errors.field)} aria-describedby={describedBy("c-field", errors.field?.message)} {...register("field")} />
        </Field>
        <Field id="c-experience" label="Niveau d'expérience" error={errors.experience?.message}>
          <Select id="c-experience" options={experienceOptions} placeholder="Sélectionner" aria-invalid={Boolean(errors.experience)} aria-describedby={describedBy("c-experience", errors.experience?.message)} {...register("experience")} />
        </Field>
        <Field id="c-position" label="Poste recherché" error={errors.desiredPosition?.message}>
          <Input id="c-position" aria-invalid={Boolean(errors.desiredPosition)} aria-describedby={describedBy("c-position", errors.desiredPosition?.message)} {...register("desiredPosition")} />
        </Field>
      </div>

      {/* Dépôt du CV : le fichier reste en mémoire le temps de l'envoi, jamais stocké dans le navigateur. */}
      <Field id="c-cv" label="CV au format PDF" error={errors.cv?.message} hint={`PDF uniquement, ${MAX_CV_SIZE / 1024 / 1024} Mo maximum.`}>
        <input
          ref={fileInputRef}
          id="c-cv"
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          aria-invalid={Boolean(errors.cv)}
          aria-describedby={describedBy("c-cv", errors.cv?.message, "hint")}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setValue("cv", file, { shouldValidate: true, shouldTouch: true });
          }}
        />
        <label
          htmlFor="c-cv"
          className="flex cursor-pointer items-center gap-4 border border-dashed border-line bg-white px-5 py-5 transition-colors hover:border-brand focus-within:border-brand"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-brand-soft text-brand">
            {cv instanceof File ? <FileText className="h-5 w-5" aria-hidden /> : <Upload className="h-5 w-5" aria-hidden />}
          </span>
          <span className="min-w-0 text-sm">
            {cv instanceof File ? (
              <>
                <span className="block truncate font-semibold text-navy-900">{cv.name}</span>
                <span className="text-muted">{(cv.size / 1024 / 1024).toFixed(2)} Mo — cliquer pour remplacer</span>
              </>
            ) : (
              <>
                <span className="block font-semibold text-navy-900">Sélectionner votre CV</span>
                <span className="text-muted">Depuis votre téléphone ou votre ordinateur</span>
              </>
            )}
          </span>
        </label>
      </Field>

      <Field id="c-letter" label="Lettre de motivation" optional error={errors.coverLetter?.message}>
        <Textarea id="c-letter" rows={5} aria-invalid={Boolean(errors.coverLetter)} {...register("coverLetter")} />
      </Field>

      <Honeypot {...register("website")} />

      <Checkbox
        id="c-consent"
        error={errors.consent?.message}
        label={
          <>
            J&apos;accepte que CTO traite mes données personnelles et mon CV dans le cadre de ses activités de recrutement,
            conformément à la{" "}
            <Link href="/politique-de-confidentialite" className="font-semibold text-navy-900 underline underline-offset-2">
              politique de confidentialité
            </Link>
            .
          </>
        }
        {...register("consent")}
      />

      {result?.status === "error" && (
        <div ref={resultRef}>
          <StatusPanel kind="error" title="Envoi impossible">
            <p>{result.message}</p>
          </StatusPanel>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="candidate-form-note" className="max-w-sm text-xs leading-relaxed text-muted">
          L&apos;inscription au vivier de talents ne constitue pas une garantie d&apos;emploi.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Envoi en cours…
            </>
          ) : (
            "Envoyer ma candidature"
          )}
        </Button>
      </div>
    </form>
  );
}
