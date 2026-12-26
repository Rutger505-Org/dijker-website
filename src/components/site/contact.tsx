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
    <section id="contact" className="bg-background">
      <div className="wrap grid gap-10 py-20 md:grid-cols-[5fr_7fr] md:gap-16 md:py-28">
        <div>
          <h2 className="display text-4xl md:text-5xl">{t("heading")}</h2>
          <p className="mt-5 max-w-prose text-lg">{t("sub")}</p>
        </div>

        {state.status === "success" ? (
          <p
            role="status"
            className="self-start rounded-lg bg-accent p-6 text-lg font-semibold text-accent-foreground"
          >
            {t("success")}
          </p>
        ) : (
          <form action={formAction} className="space-y-5">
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
            <div className="space-y-2">
              <Label htmlFor="email">{t("email")} *</Label>
              <Input id="email" name="email" type="email" required maxLength={200} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("phone")}</Label>
              <Input id="phone" name="phone" type="tel" maxLength={50} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">{t("message")} *</Label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            {state.status === "error" && (
              <p role="alert" className="text-sm text-destructive">
                {t("error")}
              </p>
            )}

            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">* {t("required")}</p>
              <SubmitButton />
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
