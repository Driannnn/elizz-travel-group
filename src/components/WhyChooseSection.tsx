"use client";

import {
  ShieldCheck,
  BookOpen,
  Building2,
  Headphones,
  CalendarCheck,
  Users,
} from "lucide-react";
import { WHY_CHOOSE_FEATURES, type WhyChooseFeature } from "@/data/site";
import { MotionReveal } from "./MotionReveal";

const ICON_MAP: Record<WhyChooseFeature["iconKey"], typeof ShieldCheck> = {
  shield: ShieldCheck,
  book: BookOpen,
  building: Building2,
  headphones: Headphones,
  calendar: CalendarCheck,
  users: Users,
};

export function WhyChooseSection() {
  const flagshipFeatures = WHY_CHOOSE_FEATURES.filter((f) => f.isFlagship);
  const supportingFeatures = WHY_CHOOSE_FEATURES.filter((f) => !f.isFlagship);

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="islamic-motif-subtle bg-surface-offwhite py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
            Standar Pelayanan Kami
          </p>
          <h2
            id="why-choose-heading"
            className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
          >
            Mengapa Memilih EL IZZ TRAVEL GROUP?
          </h2>
        </MotionReveal>

        {/* Tier 1: Two Flagship Editorial Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {flagshipFeatures.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconKey];
            const isDark = index === 1;
            return (
              <MotionReveal
                key={feature.id}
                delay={index * 0.08}
                className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-9 ${
                  isDark
                    ? "border-gold-accent/40 bg-emerald-deep text-white"
                    : "border-emerald-deep/20 bg-white text-ink-dark"
                }`}
              >
                <div>
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                      isDark
                        ? "bg-white/10 text-gold-light"
                        : "bg-emerald-soft text-emerald-primary"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3
                    className={`mt-5 font-display text-2xl font-bold sm:text-3xl ${
                      isDark ? "text-white" : "text-emerald-deep"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-3 text-base leading-relaxed ${
                      isDark ? "text-white/90" : "text-ink-dark/85"
                    }`}
                  >
                    {feature.summary}
                  </p>
                </div>

                <p
                  className={`mt-6 border-t pt-4 text-sm leading-relaxed ${
                    isDark
                      ? "border-white/20 text-gold-light"
                      : "border-emerald-deep/10 text-emerald-primary"
                  }`}
                >
                  {feature.detail}
                </p>
              </MotionReveal>
            );
          })}
        </div>

        {/* Tier 2: Four Structured Supporting Features */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {supportingFeatures.map((feature, idx) => {
            const Icon = ICON_MAP[feature.iconKey];
            return (
              <MotionReveal
                key={feature.id}
                delay={0.05 * idx}
                className="flex items-start gap-4 rounded-xl border border-emerald-deep/15 bg-white p-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-soft text-emerald-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-emerald-deep">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-dark/85">
                    {feature.summary}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
