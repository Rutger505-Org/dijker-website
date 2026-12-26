import { VehicleDrawing } from "@/components/site/vehicle-drawing";
import { useTranslations } from "next-intl";

// Back to front, matching the callouts in VehicleDrawing.
const items = ["boot", "comfort", "free", "protection", "fast"] as const;

export function Properties() {
  const t = useTranslations("dijker");

  return (
    <section id="dijker">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-[5fr_7fr] md:gap-12">
          <h2 className="display text-4xl md:text-5xl">{t("heading")}</h2>
          <p className="max-w-prose text-lg md:text-xl md:leading-relaxed">
            {t("body")}
          </p>
        </div>

        <h3 className="display mt-20 text-2xl md:text-3xl">
          {t("highlightsHeading")}
        </h3>
        <div className="mt-6">
          <VehicleDrawing />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-5">
            {items.map((key) => (
              <li
                key={key}
                className="border-t-2 border-foreground pt-4 pb-8 sm:pr-7"
              >
                <h4 className="display text-xl">{t(`props.${key}.title`)}</h4>
                <p className="mt-2 text-muted-foreground">
                  {t(`props.${key}.text`)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 max-w-4xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          {t.rich("closing", {
            em: (chunks) => (
              <strong className="bg-accent box-decoration-clone px-1 font-semibold">
                {chunks}
              </strong>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
