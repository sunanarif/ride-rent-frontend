"use client";

import Image from "next/image";
import { Clock, ShieldCheck, Persons } from "@gravity-ui/icons";

export function Banner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#091821]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/Car Banner.webp"
          alt="RideRent SUV by the coast"
          fill
          priority
          className="object-cover object-right md:object-center"
        />
        {/* Left-to-right dark gradient overlay for readable text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#091821] via-[#091821]/85 to-transparent" />
        {/* Extra bottom fade so bottom icons stay readable on mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#091821]/90 via-transparent to-transparent md:from-[#091821]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col justify-between px-4 py-12 sm:min-h-[540px] sm:px-6 sm:py-16 lg:min-h-[600px] lg:px-8">
        {/* Top / Main Text */}
        <div className="my-auto max-w-xl">
          {/* Pill Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4fb8a9]" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-200 sm:text-xs">
              The Rental Marketplace
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block text-white">Your ride.</span>
            <span className="block text-[#8ad8cc]">Your way.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg">
            Find cars and bikes from local owners. Rent by the hour or the day,
            and go wherever plans take you.
          </p>
        </div>

        {/* Bottom Feature Points */}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 text-xs text-gray-400 sm:mt-12 sm:text-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-[#4fb8a9]" />
            <span>Hourly or daily rentals</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#4fb8a9]" />
            <span>Checkout via Stripe (demo)</span>
          </div>
          <div className="flex items-center gap-2">
            <Persons className="h-4 w-4 shrink-0 text-[#4fb8a9]" />
            <span>Vehicles from local owners</span>
          </div>
        </div>
      </div>
    </section>
  );
}