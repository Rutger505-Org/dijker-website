"use client";

import { submitContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  const t = useTranslations("contact");
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending ? t("sending") : t("send")}
    </Button>
  );
}

export function Contact() {
  const t = useTranslations("contact");
  const [state, formAction] = useActionState<ContactState, FormData>(
    submitContact,
    { status: "idle" },
  );

  return (
    <section id="contact" className="bg-background rounded-3xl p-5.5 md:p-11">
      <h2 className="text-3xl font-bold tracking-tight md:text-[2.125rem]">
        {t("heading")}
      </h2>
      <p className="mt-4 text-pretty">{t("sub")}</p>

      {state.status === "success" ? (
        <p role="status" className="bg-mist mt-8 rounded-lg p-4 font-semibold">
          {t("success")}
        </p>
      ) : (
        <form action={formAction} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">{t("firstName")} *</Label>
              <Input id="firstName" name="firstName" required maxLength={100} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{t("lastName")} *</Label>
              <Input id="lastName" name="lastName" required maxLength={100} />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">{t("email")} *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("phone")}</Label>
              <Input id="phone" name="phone" type="tel" maxLength={50} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">{t("message")} *</Label>
            <textarea
              id="message"
              name="message"
              required
              maxLength={5000}
              rows={5}
              className="border-input bg-background focus-visible:ring-ring flex w-full rounded-md border px-3.5 py-2.5 text-base outline-none focus-visible:ring-2"
            />
          </div>

          {state.status === "error" && (
            <p role="alert" className="text-destructive font-semibold">
              {t("error")}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[0.9375rem]">* {t("required")}</p>
            <SubmitButton />
          </div>
        </form>
      )}
    </section>
  );
}
