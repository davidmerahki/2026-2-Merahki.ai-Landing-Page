"use client";

import { useEffect, useState } from "react";

// Botón fijo de agendar en celular para las páginas internas (6-dic-2026), igual que .mcta en los homes.
// Aparece cuando el botón del hero ya salió de la pantalla y se esconde al llegar al cierre (#contact),
// donde está el formulario. En tabletas y escritorio no se muestra: ahí el menú ya trae «Agendar».
export default function BarraAgendar({ href, texto }: { href: string; texto: string }) {
  const [ver, setVer] = useState(false);

  useEffect(() => {
    const cta = document.getElementById("pp-cta");
    const fin = document.getElementById("contact");
    if (!cta || !fin) return;
    let raf = 0;
    const medir = () => {
      raf = 0;
      const pasoElHero = cta.getBoundingClientRect().bottom < 0;
      const antesDelCierre = fin.getBoundingClientRect().top > window.innerHeight;
      setVer(pasoElHero && antesDelCierre);
    };
    const programar = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    return () => {
      window.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="barra-movil" hidden={!ver}>
      <a className="btn btn-p" href={href} target="_blank" rel="noopener">
        {texto}
      </a>
    </div>
  );
}
