import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="ApexOra home">
      <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="apexGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#29A3FF" />
            <stop offset="1" stopColor="#0D63FF" />
          </linearGradient>
        </defs>
        <path
          d="M20 2L37 35H27.5L20 20.5L12.5 35H3L20 2Z"
          fill="url(#apexGrad)"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <circle cx="20" cy="13" r="3.2" fill="white" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight text-white">
        Apex<span className="text-accent">Ora</span>
      </span>
    </Link>
  );
}
