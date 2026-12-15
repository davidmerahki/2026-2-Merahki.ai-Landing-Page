import "@/components/blog/blog.css";

// Todas las rutas del blog usan los design tokens oscuros de los productos (15-dic-2026). La capa .blog-mp también
// pone en tokens las páginas del blog hechas a mano (fondo, tarjetas y degradados). Ver src/components/blog/blog.css.
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mp blog-mp" data-tema="oscuro">
      {children}
    </div>
  );
}
