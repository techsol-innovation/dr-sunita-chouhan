"use client";

import { motion } from "framer-motion";

export function BrandCrest({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate outer botanical laurel */}
      <path
        d="M15 44C10.5 36 11 24 18 16.5C17 24.5 18 32.5 23 39"
        stroke="#164241"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M49 44C53.5 36 53 24 46 16.5C47 24.5 46 32.5 41 39"
        stroke="#164241"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Left & Right leaf accents */}
      <path
        d="M13 31C9 29 7.5 24.5 10.5 21.5C13.5 23.5 15 27.5 13 31Z"
        fill="#ECEFEB"
        stroke="#164241"
        strokeWidth="1.35"
      />
      <path
        d="M51 31C55 29 56.5 24.5 53.5 21.5C50.5 23.5 49 27.5 51 31Z"
        fill="#ECEFEB"
        stroke="#164241"
        strokeWidth="1.35"
      />
      {/* Mother & Child tender embrace in dusty rose */}
      <circle cx="33.5" cy="18" r="4.5" fill="#F3E1E2" stroke="#BC6C76" strokeWidth="1.6" />
      <path
        d="M23 47C23 35.5 27.5 27.5 34.5 26C38.5 25.2 42 28.5 41.5 33.5C41 39 36.5 43.5 32 47.5"
        stroke="#BC6C76"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="29.5" r="3" fill="#FBF8F6" stroke="#164241" strokeWidth="1.5" />
      <path
        d="M23.5 35.5C25.5 34.5 28.5 35.5 30.5 38.5"
        stroke="#164241"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Base horizon flourish */}
      <path
        d="M19 48.5C26 52.5 38 52.5 45 48.5"
        stroke="#C9A97E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MotherhoodLineArt({
  className = "w-full h-auto",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const mainStroke = light ? "rgba(255,255,255,0.45)" : "#BC6C76";
  const leafStroke = light ? "rgba(255,255,255,0.28)" : "#78928C";
  const heartFill = light ? "rgba(255,255,255,0.16)" : "#F3E1E2";

  return (
    <svg
      viewBox="0 0 240 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gentle backdrop aura */}
      {!light && (
        <circle cx="130" cy="128" r="82" fill="#F6E9E8" opacity="0.55" />
      )}

      {/* Floating gentle heart */}
      <motion.path
        d="M52 72C48.5 64.5 38 64.5 35.5 72C33.5 78.2 40.5 85.5 52 93.5C63.5 85.5 70.5 78.2 68.5 72C66 64.5 55.5 64.5 52 72Z"
        fill={heartFill}
        stroke={mainStroke}
        strokeWidth="1.35"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: [0.96, 1.04, 0.96], opacity: 1 }}
        transition={{
          opacity: { duration: 0.8, delay: 0.4 },
          scale: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      {/* Mother profile continuous editorial line */}
      <motion.path
        d="M118 42C136 36 158 46 164 68C168 82 162 96 155 104C152 108 156 116 151 122C146 128 136 126 130 124"
        stroke={mainStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
      />
      <motion.path
        d="M126 56C116 64 112 78 116 90C118 96 112 102 115 108C118 114 125 117 130 118"
        stroke={mainStroke}
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
      />
      {/* Closed serene eye & soft smile */}
      <path
        d="M124 81C127 83 132 82.5 134 80.5"
        stroke={mainStroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M120 99C123 101 127 100.5 129.5 99"
        stroke={mainStroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Embracing arms & shoulder flow */}
      <motion.path
        d="M161 114C181 132 184 166 169 194C153 222 116 232 88 214C70 202 64 176 72 154"
        stroke={leafStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, ease: "easeOut", delay: 0.5 }}
      />
      <motion.path
        d="M150 132C155 154 143 179 119 188C101 195 86 187 82 173"
        stroke={mainStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.7 }}
      />

      {/* Nestled Infant */}
      <motion.path
        d="M84 114C73 116 67 127 70 138C73 148 84 153 95 149C106 145 110 132 105 122C100 114 91 113 84 114Z"
        stroke={mainStroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.6 }}
      />
      <path
        d="M86 128C89 130 92 129.5 94 128"
        stroke={mainStroke}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <motion.path
        d="M72 146C68 164 76 181 94 185C108 188 121 178 124 164"
        stroke={mainStroke}
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.8 }}
      />

      {/* Botanical olive/leaf flourish */}
      <motion.path
        d="M178 182C194 168 206 148 209 124"
        stroke={leafStroke}
        strokeWidth="1.45"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.9 }}
      />
      <path
        d="M196 154C204 150 212 152 214 159C206 163 199 161 196 154Z"
        stroke={leafStroke}
        strokeWidth="1.25"
      />
      <path
        d="M204 136C212 132 220 134 222 141C214 145 207 143 204 136Z"
        stroke={leafStroke}
        strokeWidth="1.25"
      />
    </svg>
  );
}
