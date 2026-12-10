import Link from "next/link";
import { X } from "lucide-react";
import modalStyles from "@/components/observatory/ObservatoryModal.module.css";

interface Props {
  params: Promise<{ locale: string }>;
}

export const metadata = {
  title: "¿A dónde va el dinero del INE? | Observatorio AGIL",
  description:
    "Especial interactivo de inteligencia de datos sobre el presupuesto, contrataciones, nómina y viáticos del Instituto Nacional Electoral.",
};

export default async function ObservatorioInePage({ params }: Props) {
  const { locale } = await params;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        background: "#080808",
        overflow: "hidden",
        zIndex: 9999,
      }}
    >
      {/* Minimalist floating close button */}
      <Link
        href={`/${locale}/observatorio`}
        className={modalStyles.closeBtn}
        aria-label="Cerrar tablero y volver al observatorio"
      >
        <X size={15} />
        <span className={modalStyles.closeText}>Cerrar</span>
      </Link>

      {/* Clean full-bleed iframe */}
      <iframe
        src="/tableros/ine/index.html"
        title="Radiografía Financiera y Operativa del INE — AGIL"
        className={modalStyles.iframe}
        loading="eager"
      />
    </div>
  );
}
