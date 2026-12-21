"use client";

import { useState } from "react";
import { Car, Luggage, Users } from "@/components/ui/icons";
import { suggestVehicle } from "@/lib/content";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";

export default function VehicleChooser() {
  const { open } = useEnquiry();
  const [people, setPeople] = useState(4);
  const [bags, setBags] = useState(3);
  const pick = suggestVehicle(people, bags);

  return (
    <div data-reveal className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-7">
      <p className="flex items-center gap-2 text-sm font-semibold text-saffron-300">
        <Car className="size-4" /> Quick vehicle chooser
      </p>
      <h3 className="mt-3 text-2xl font-semibold leading-tight">
        Which vehicle <span className="text-saffron-300">do you need?</span>
      </h3>

      <Slider
        icon={<Users className="size-4" />}
        label="Passengers"
        value={people}
        min={1}
        max={26}
        onChange={setPeople}
      />
      <Slider
        icon={<Luggage className="size-4" />}
        label="Large bags"
        value={bags}
        min={0}
        max={30}
        onChange={setBags}
      />

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5" aria-live="polite">
        <p className="text-xs text-white/50">We&apos;d suggest</p>
        <p key={pick.name} className="mt-1 animate-[fadeUp_.5s_var(--ease-expo)] text-xl font-semibold text-white">
          {pick.name}
        </p>
        <p className="mt-1 text-sm text-white/65">{pick.why}</p>
      </div>

      <button
        type="button"
        onClick={() =>
          open({ subject: "Group Travel", context: `${pick.name} for ${people} passengers, ${bags} large bags` })
        }
        className="btn btn-primary mt-5 w-full"
      >
        Get a quote for this
      </button>
      <p className="mt-3 text-center text-xs text-white/45">
        Going one size up is often better than an uncomfortable 8-hour ride.
      </p>
    </div>
  );
}

function Slider({
  icon,
  label,
  value,
  min,
  max,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="mt-6 block">
      <span className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 text-white/70">
          {icon} {label}
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-semibold tabular-nums">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3 w-full"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </label>
  );
}
