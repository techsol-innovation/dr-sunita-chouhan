import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { DOCTOR_PROFILE, SOCIAL_LINKS } from "@/data/doctor-data";
import { SOCIAL_ICON_MAP } from "./icons/SocialIcons";

export function TopBar() {
  return (
    <div className="hidden md:block bg-emerald-teal text-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-2.5 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex items-center gap-7 font-sans text-[13px] font-medium">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            {DOCTOR_PROFILE.city}
          </span>
          <a
            href={`tel:${DOCTOR_PROFILE.phoneHref}`}
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <Phone className="h-3.5 w-3.5" />
            {DOCTOR_PROFILE.phoneDisplay}
          </a>
          {DOCTOR_PROFILE.email ? (
            <a
              href={`mailto:${DOCTOR_PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Mail className="h-3.5 w-3.5" />
              {DOCTOR_PROFILE.email}
            </a>
          ) : (
            <a
              href={`tel:${DOCTOR_PROFILE.hospitalHelplineHref}`}
              className="hidden lg:inline-flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Phone className="h-3.5 w-3.5" />
              KDAH 24 Hrs: {DOCTOR_PROFILE.hospitalHelplineDisplay}
            </a>
          )}
        </div>

        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((s) => {
            const Icon = SOCIAL_ICON_MAP[s.id];
            return s.url ? (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="transition-opacity hover:opacity-75"
              >
                <Icon className="h-4 w-4" />
              </a>
            ) : (
              <span key={s.id} className="opacity-90" title={s.label}>
                <Icon className="h-4 w-4" />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
