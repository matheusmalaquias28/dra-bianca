"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PageFlip } from "page-flip";

export type FlipbookPage = { src: string; srcSet?: string; sizes?: string; alt: string };

type Mode = "spread" | "single";

/** Abaixo disso a revista mostra uma página por vez. */
const SPREAD_MIN_VIEWPORT = 768;

export function Flipbook({ pages }: { pages: FlipbookPage[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(0);

  const [ratio, setRatio] = useState<number | null>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [current, setCurrent] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const total = pages.length;

  // Proporção da página = proporção da capa.
  useEffect(() => {
    const img = new Image();
    if (pages[0].srcSet) img.srcset = pages[0].srcSet;
    if (pages[0].sizes) img.sizes = pages[0].sizes;
    img.src = pages[0].src;
    img.onload = () => setRatio(img.naturalWidth / img.naturalHeight);
    img.onerror = () => setRatio(210 / 297); // A4
  }, [pages]);

  // Ajusta a largura do livro para caber na tela (largura e altura).
  const fit = useCallback(() => {
    const stage = stageRef.current;
    const host = hostRef.current;
    if (!stage || !host || !ratio) return;
    const nextMode: Mode = window.innerWidth >= SPREAD_MIN_VIEWPORT ? "spread" : "single";
    const maxH = window.innerHeight * (document.fullscreenElement ? 0.86 : nextMode === "spread" ? 0.74 : 0.66);
    const availW = stage.clientWidth;
    const pageW = Math.min(nextMode === "spread" ? availW / 2 : availW, maxH * ratio);
    host.style.width = `${Math.floor(nextMode === "spread" ? pageW * 2 : pageW)}px`;
    setMode(nextMode);
    flipRef.current?.update();
  }, [ratio]);

  useEffect(() => {
    if (!ratio) return;
    fit();
    // No celular a barra de endereço some/aparece ao rolar e muda só a altura da
    // janela — redimensionar o livro nessa hora faz a página "pular".
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW && window.innerWidth < SPREAD_MIN_VIEWPORT) return;
      lastW = window.innerWidth;
      fit();
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("fullscreenchange", fit);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("fullscreenchange", fit);
    };
  }, [ratio, fit]);

  // Monta o livro. Recria só quando muda entre página dupla e simples.
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !ratio || !mode) return;
    let cancelled = false;
    let instance: PageFlip | null = null;

    // A lib remove o próprio elemento raiz no destroy(), então ele não pode ser do React.
    const root = document.createElement("div");
    root.className = "revista-book";
    pages.forEach((p, i) => {
      const page = document.createElement("div");
      page.className = `revista-page ${i % 2 === 0 ? "is-right" : "is-left"}`;
      if (i === 0 || i === total - 1) page.dataset.density = "hard";
      const img = document.createElement("img");
      img.alt = p.alt;
      img.draggable = false;
      img.decoding = "async";
      img.loading = i < 4 ? "eager" : "lazy";
      if (p.sizes) img.sizes = p.sizes;
      if (p.srcSet) img.srcset = p.srcSet;
      img.src = p.src;
      page.appendChild(img);
      root.appendChild(page);
    });
    host.appendChild(root);

    const startPage = currentRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("page-flip").then(({ PageFlip }) => {
      if (cancelled) return;
      instance = new PageFlip(root, {
        width: 1000,
        height: Math.round(1000 / ratio),
        size: "stretch",
        minWidth: mode === "single" ? 2000 : 0,
        maxWidth: 4000,
        minHeight: 0,
        maxHeight: 6000,
        usePortrait: mode === "single",
        showCover: true,
        startPage,
        drawShadow: true,
        maxShadowOpacity: 0.45,
        flippingTime: reduceMotion ? 300 : 900,
        mobileScrollSupport: true,
        showPageCorners: true,
      });
      instance.loadFromHTML(root.querySelectorAll<HTMLElement>(".revista-page"));
      // `minWidth` alto só serve pra forçar o modo retrato — não pode virar CSS.
      root.style.minWidth = "0";
      root.style.maxWidth = "none";
      instance.update();
      instance.on("flip", (e) => {
        currentRef.current = e.data as number;
        setCurrent(currentRef.current);
      });
      flipRef.current = instance;
    });

    return () => {
      cancelled = true;
      flipRef.current = null;
      if (instance) instance.destroy();
      else root.remove();
    };
  }, [pages, ratio, mode, total]);

  // Teclado: setas viram a página.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, [contenteditable]")) return;
      if (e.key === "ArrowRight") flipRef.current?.flipNext();
      if (e.key === "ArrowLeft") flipRef.current?.flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Pré-carrega as próximas páginas para a virada não mostrar imagem em branco.
  useEffect(() => {
    for (let i = current + 1; i <= Math.min(current + 4, total - 1); i++) {
      const img = new Image();
      if (pages[i].sizes) img.sizes = pages[i].sizes!;
      if (pages[i].srcSet) img.srcset = pages[i].srcSet!;
      img.src = pages[i].src;
    }
    // Centraliza a miniatura atual rolando só o trilho — `scrollIntoView` também
    // rolaria a página na vertical e puxaria a tela para baixo a cada virada.
    const rail = thumbsRef.current;
    const thumb = rail?.querySelector<HTMLElement>(`[data-index="${current}"]`);
    if (rail && thumb) {
      const left = thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2;
      rail.scrollTo({ left, behavior: "smooth" });
    }
  }, [current, pages, total]);

  const visible = visiblePages(current, total, mode);
  const atStart = current === 0;
  const atEnd = visible[visible.length - 1] >= total - 1;

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stageRef.current?.parentElement?.requestFullscreen?.();
  };

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  return (
    <div className={`flex w-full flex-col items-center ${fullscreen ? "h-full justify-center bg-espresso" : ""}`}>
      <div ref={stageRef} className="relative flex w-full justify-center">
        {!ratio ? (
          <div className="aspect-[3/4] w-full max-w-sm animate-pulse rounded-sm bg-sand-soft" aria-hidden />
        ) : null}
        <div
          ref={hostRef}
          data-mode={mode ?? undefined}
          className="revista-host relative"
          aria-roledescription="revista"
          aria-label={`Revista com ${total} páginas`}
        />
      </div>

      <div
        className={`mt-8 flex w-full max-w-md items-center justify-between gap-4 ${fullscreen ? "text-cloud" : "text-espresso"}`}
      >
        <NavButton label="Página anterior" disabled={atStart} onClick={() => flipRef.current?.flipPrev()}>
          <path d="M15 5l-7 7 7 7" />
        </NavButton>

        <div className="flex flex-col items-center gap-1">
          <span className="font-display text-[1.375rem] leading-none font-semibold tabular-nums" aria-live="polite">
            {pageLabel(visible, total)}
          </span>
          <span className="text-[0.625rem] font-semibold tracking-[0.3em] uppercase opacity-50">de {total}</span>
        </div>

        <NavButton label="Próxima página" disabled={atEnd} onClick={() => flipRef.current?.flipNext()}>
          <path d="M9 5l7 7-7 7" />
        </NavButton>
      </div>

      <div className="mt-6 flex items-center gap-6">
        <p className={`hidden text-[0.75rem] sm:block ${fullscreen ? "text-cloud/50" : "text-espresso/45"}`}>
          Arraste o canto da página ou use as setas do teclado.
        </p>
        <button
          type="button"
          onClick={toggleFullscreen}
          className={`text-[0.6875rem] font-semibold tracking-[0.25em] uppercase underline-offset-4 transition-colors hover:text-gold hover:underline ${
            fullscreen ? "text-cloud/70" : "text-espresso/60"
          }`}
        >
          {fullscreen ? "Sair da tela cheia" : "Tela cheia"}
        </button>
      </div>

      {!fullscreen ? (
        <div
          ref={thumbsRef}
          className="no-scrollbar relative mt-14 flex w-full gap-3 overflow-x-auto px-1 pt-2 pb-2"
          aria-label="Páginas da revista"
          data-lenis-prevent
        >
          {pages.map((p, i) => {
            const active = visible.includes(i);
            return (
              <button
                key={p.src}
                type="button"
                data-index={i}
                onClick={() => flipRef.current?.flip(i)}
                aria-label={`Ir para a página ${i + 1}`}
                aria-current={active ? "page" : undefined}
                className={`group relative w-16 shrink-0 overflow-hidden rounded-[3px] transition-all duration-500 ease-[var(--ease-brand)] sm:w-20 ${
                  active ? "-translate-y-1 ring-2 ring-gold ring-offset-2 ring-offset-cloud" : "opacity-55 hover:opacity-100"
                }`}
                style={ratio ? { aspectRatio: ratio } : { aspectRatio: "3 / 4" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes="80px"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-espresso/70 py-0.5 text-center text-[0.5625rem] font-semibold text-cloud tabular-nums">
                  {i + 1}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function NavButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-14 items-center justify-center rounded-full border border-current/20 transition-all duration-500 ease-[var(--ease-brand)] hover:border-gold hover:bg-gold hover:text-espresso disabled:pointer-events-none disabled:opacity-25"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </button>
  );
}

/** Índices das páginas visíveis. Com capa avulsa, as duplas são [1,2], [3,4]… */
function visiblePages(current: number, total: number, mode: Mode | null): number[] {
  if (mode !== "spread" || current === 0) return [current];
  const left = current % 2 === 1 ? current : current - 1;
  return left + 1 < total ? [left, left + 1] : [left];
}

function pageLabel(visible: number[], total: number): string {
  if (visible[0] === 0) return "Capa";
  if (visible.length === 1 && visible[0] === total - 1) return "Fim";
  return visible.map((i) => String(i + 1).padStart(2, "0")).join("–");
}
