"use client";

import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

const axle = { x: 215, y: 210 };
const wheelRadius = 178;
const hubRadius = 22;
const beltPitch = 13;
const pedal = { start: 470, travel: 230, y: 150 };
const pushMs = 1300;
const returnMs = 700;

const beltLength = (radius: number) =>
  (Math.PI * (radius ** 2 - hubRadius ** 2)) / beltPitch;
const spiralRadius = (length: number) =>
  Math.sqrt((length * beltPitch) / Math.PI + hubRadius ** 2);
const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;

function beltPath(radius: number, pedalX: number) {
  const dx = pedalX - axle.x;
  const dy = pedal.y - axle.y;
  const end = Math.atan2(dy, dx) - Math.acos(radius / Math.hypot(dx, dy));
  const turns = (radius - hubRadius) / beltPitch;
  const steps = Math.max(12, Math.ceil(turns * 40));
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const part = i / steps;
    const angle = end - 2 * Math.PI * turns * (1 - part);
    const r = hubRadius + (radius - hubRadius) * part;
    return `${(axle.x + r * Math.cos(angle)).toFixed(1)} ${(axle.y + r * Math.sin(angle)).toFixed(1)}`;
  });
  return `M${points.join("L")}L${pedalX.toFixed(1)} ${pedal.y}`;
}

// Pulling belt off a wide spiral turns the wheel less than pulling the same
// length off a narrow one. That difference is the gear.
export function BeltDriveDemo() {
  const t = useTranslations("technique");
  const [gear, setGear] = useState(35);
  const [stroke, setStroke] = useState(0);
  const [angle, setAngle] = useState(0);
  const [pushing, setPushing] = useState(false);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const wound = beltLength(100 - gear * 0.58);
  const radius = spiralRadius(wound - stroke * pedal.travel);
  const pedalX = pedal.start + stroke * pedal.travel;

  function push() {
    setPushing(true);
    const begin = performance.now();
    const turned = (part: number) =>
      ((2 * Math.PI) / beltPitch) *
      (spiralRadius(wound) - spiralRadius(wound - part * pedal.travel));

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - begin);
      const forward = ease(Math.min(1, elapsed / pushMs));
      const back = ease(Math.min(1, Math.max(0, elapsed - pushMs) / returnMs));
      setAngle(angle + turned(forward));
      setStroke(forward - back);
      if (elapsed < pushMs + returnMs) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setPushing(false);
      }
    };
    frame.current = requestAnimationFrame(tick);
  }

  return (
    <div>
      <svg
        viewBox="20 14 740 391"
        role="img"
        aria-label={t("demoAlt")}
        className="block w-full"
      >
        <path
          d="M20 398H760"
          stroke="currentColor"
          strokeWidth="5"
          strokeDasharray="46 24"
          strokeDashoffset={(angle * wheelRadius).toFixed(1)}
          opacity="0.5"
        />
        <g
          transform={`translate(${axle.x} ${axle.y}) rotate(${((angle * 180) / Math.PI).toFixed(1)})`}
        >
          <circle r={wheelRadius} fill="none" stroke="currentColor" strokeWidth="14" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path
              key={a}
              d={`M0 0V${-wheelRadius}`}
              transform={`rotate(${a})`}
              stroke="currentColor"
              strokeWidth="12"
              opacity="0.3"
            />
          ))}
          <circle cy={-wheelRadius} r="13" className="fill-accent" />
        </g>
        <path
          d={`M${pedal.start - 30} ${pedal.y + 42}H${pedal.start + pedal.travel + 40}`}
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <circle cx={axle.x} cy={axle.y} r={hubRadius} fill="currentColor" />
        <path
          d={beltPath(radius, pedalX)}
          fill="none"
          className="stroke-accent"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <g transform={`translate(${pedalX.toFixed(1)} ${pedal.y})`} fill="currentColor">
          <rect x="-7" y="-6" width="14" height="48" rx="3" />
          <rect x="-12" y="-62" width="18" height="74" rx="6" transform="rotate(14)" />
          <circle cy="42" r="11" />
        </g>
      </svg>

      <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <label htmlFor="gear" className="font-semibold">
            {t("gear")}
          </label>
          <input
            id="gear"
            type="range"
            min={0}
            max={100}
            value={gear}
            disabled={pushing}
            onChange={(event) => setGear(Number(event.target.value))}
            className="range-gear"
          />
          <div className="flex justify-between gap-4 text-sm text-white/80">
            <span>{t("gearLight")}</span>
            <span className="text-right">{t("gearHeavy")}</span>
          </div>
        </div>
        <Button
          type="button"
          size="lg"
          onClick={push}
          disabled={pushing}
          className="bg-accent text-accent-foreground hover:bg-white disabled:opacity-70"
        >
          {t("push")}
        </Button>
      </div>
      <p className="mt-4 text-sm text-white/80">{t("demoNote")}</p>
    </div>
  );
}
