import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X } from "lucide-react";
import couponAsset from "@/assets/cupom-off-glow2.png.asset.json";

// Link de destino da oferta
const DESTINATION_URL = "https://ventiladorshop.lovable.app";

export const Route = createFileRoute("/")({
  // Keep this small, single-screen page in the initial bundle so hydration
  // does not depend on fetching a second route module.
  codeSplitGroupings: [],
  head: () => ({
    meta: [
      { title: "Cupom de desconto — Resgatar agora" },
      {
        name: "description",
        content: "Seu cupom exclusivo está liberado. Resgate agora.",
      },
      { property: "og:title", content: "Cupom de desconto — Resgatar agora" },
      {
        property: "og:description",
        content: "Seu cupom exclusivo está liberado. Resgate agora.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [redirected, setRedirected] = useState(false);

  const handleGoToOffer = () => {
    if (DESTINATION_URL) {
      window.location.href = DESTINATION_URL;
      return;
    }
    setRedirected(true);
  };

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-6">
      <section
        aria-label="Cupom de desconto"
        className="relative flex w-full max-w-[400px] flex-col items-center overflow-hidden rounded-[2rem] border border-border bg-card px-6 pt-14 pb-8 text-center shadow-lg"
      >
        <button
          type="button"
          onClick={handleGoToOffer}
          aria-label="Sair"
          className="absolute top-4 right-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground active:scale-95"
        >
          <X className="h-5 w-5" strokeWidth={2.5} />
        </button>

        <p className="text-xs font-bold tracking-[0.16em] text-accent-foreground uppercase">
          Desconto liberado
        </p>

        <div className="relative mt-5 flex w-full items-center justify-center rounded-3xl bg-surface-tint px-4 py-7">
          <img
            src={couponAsset.url}
            alt="Cupom OFF"
            className="animate-coupon-float w-full max-w-[270px] select-none object-contain"
          />
        </div>

        {redirected ? (
          <div className="mt-7 w-full">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground">
              <Check className="h-6 w-6" strokeWidth={3} />
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground">
              Cupom resgatado!
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Assim que o link de destino for configurado, este botão e o X levarão direto para a oferta.
            </p>
            <button
              type="button"
              onClick={() => setRedirected(false)}
              className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-2xl bg-secondary px-5 text-sm font-bold text-secondary-foreground transition-colors hover:bg-accent"
            >
              Voltar ao cupom
            </button>
          </div>
        ) : (
          <div className="mt-7 w-full">
            <h1 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground">
              Garanta seu cupom de desconto
            </h1>
            <p className="mt-2.5 text-base text-muted-foreground">
              Toque no botão abaixo para resgatar seu desconto agora.
            </p>
            <button
              type="button"
              onClick={handleGoToOffer}
              className="shadow-cta mt-7 inline-flex h-14 w-full cursor-pointer items-center justify-center rounded-2xl bg-primary px-6 font-display text-lg font-extrabold tracking-tight text-primary-foreground transition-transform hover:brightness-105 active:scale-[0.98]"
            >
              Resgatar agora
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
