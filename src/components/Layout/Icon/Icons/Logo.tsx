import Link from "next/link";

import ONLogo from "@/assets/icons/logo-2lines.svg";

interface LogoProps {
  className: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Przejdź do strony głównej"
      className="text-(--gray-100)"
    >
      <ONLogo className={className} />
    </Link>
  );
}
