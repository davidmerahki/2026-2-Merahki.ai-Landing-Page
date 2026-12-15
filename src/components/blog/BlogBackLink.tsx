"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePathname } from "next/navigation";

export default function BlogBackLink() {
  const pathname = usePathname();
  const isEs = pathname.startsWith("/es/");
  return (
    <Link
      href={isEs ? "/es/blog" : "/blog"}
      className="inline-flex items-center gap-2 text-sm mb-8 transition-colors text-[color:var(--mp-texto-2)] hover:text-[color:var(--mp-texto)]"
    >
      <ArrowLeft className="w-4 h-4" />
      {isEs ? "Blog & Artículos" : "Blog & Articles"}
    </Link>
  );
}
