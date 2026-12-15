import Link from "next/link";

/** Tarjeta de artículo del blog con los tokens oscuros (clases bc-* en blog.css). La usan el índice y «Sigue leyendo». */
export default function BlogCard({ href, kicker, title, description, pie }: {
  href: string;
  kicker: string;
  title: string;
  description?: string;
  pie?: string;
}) {
  return (
    <Link href={href} className="bc">
      <p className="bc-kicker">{kicker}</p>
      <h3 className="bc-t">{title}</h3>
      {description && <p className="bc-d">{description}</p>}
      <p className="bc-pie">
        <span>{pie}</span>
        <span aria-hidden>›</span>
      </p>
    </Link>
  );
}
