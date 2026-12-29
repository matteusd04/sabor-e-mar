"use client";

import { useRef } from "react";
import { COM_MOVIMENTO, gsap, useGSAP } from "@/lib/gsap";

const PALAVRAS = ["Sabor", "e mar"];

export function Hero() {
  const raiz = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(raiz);

      mm.add(COM_MOVIMENTO, () => {
        // Se o navegador bloquear o autoplay, o poster continua no lugar.
        video.current?.play().catch(() => {});

        // 1. Tensão: no escuro, só o topo das letras passa da linha d'água.
        // 2. A linha se fecha e tudo para.
        // 3. O mar acende e as palavras emergem.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .set("[data-veu]", { autoAlpha: 1 })
          .set("[data-palavra]", { autoAlpha: 1, yPercent: 102 })
          .to("[data-palavra]", {
            yPercent: 77,
            duration: 1.5,
            ease: "power2.inOut",
            stagger: 0.2,
          }, 0.3)
          .fromTo(
            "[data-linha]",
            { autoAlpha: 1, scaleX: 0 },
            { scaleX: 1, duration: 1.9, ease: "power2.inOut" },
            0.3,
          )
          .to("[data-palavra]", {
            yPercent: 83,
            duration: 0.7,
            ease: "sine.inOut",
          }, 2.2)
          .addLabel("emerge", 3.1)
          .to("[data-veu]", { autoAlpha: 0, duration: 2.2 }, "emerge")
          .to("[data-palavra]", {
            yPercent: 0,
            duration: 1.5,
            stagger: 0.2,
          }, "emerge")
          .fromTo(
            "[data-apoio]",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 1, stagger: 0.2 },
            "emerge+=0.9",
          );

        gsap.fromTo(
          "[data-gota]",
          { yPercent: -100 },
          { yPercent: 200, duration: 1.8, ease: "power2.inOut", repeat: -1 },
        );

        // O pai some com o scroll. A entrada anima só o filho.
        gsap.to("[data-indicador]", {
          autoAlpha: 0,
          y: 24,
          ease: "none",
          scrollTrigger: {
            trigger: raiz.current,
            start: "top top",
            end: "12% top",
            scrub: true,
          },
        });

        // Saída: a câmera avança e o mar escurece até o próximo plano.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: raiz.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          })
          .to("[data-fundo]", { scale: 1.18, yPercent: 12 }, 0)
          .fromTo("[data-noite]", { opacity: 0 }, { opacity: 1 }, 0);
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      className="relative isolate flex h-svh min-h-[30rem] flex-col justify-end overflow-hidden"
    >
      <div data-fundo className="absolute inset-0 -z-10">
        <video
          ref={video}
          className="size-full object-cover object-[68.5%_60%]"
          poster="/armacao.jpg"
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/hero.webm" type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-linear-to-t from-abismo/90 via-abismo/25 to-abismo/30" />
      </div>
      <div
        data-veu
        className="absolute inset-0 -z-10 bg-abismo parado:hidden"
      />
      <div data-noite className="absolute inset-0 -z-10 bg-abismo opacity-0" />

      <div className="px-5 pb-6 md:px-10 md:pb-8">
        <h1
          aria-label="Sabor e Mar"
          className="flex flex-col font-titulo text-[min(41vw,30svh)] leading-[0.82] font-semibold uppercase md:flex-row md:gap-[0.2em] md:text-[min(20.5vw,60svh)]"
        >
          {PALAVRAS.map((palavra) => (
            <span
              key={palavra}
              aria-hidden="true"
              className="block overflow-hidden"
            >
              <span data-palavra data-anima className="block whitespace-nowrap">
                {palavra}
              </span>
            </span>
          ))}
        </h1>

        <div
          data-linha
          data-anima
          className="h-px origin-left bg-lampiao"
        />

        <div className="mt-5 flex items-end justify-between gap-6">
          <div className="text-base leading-relaxed md:text-lg">
            <p data-apoio data-anima className="max-w-[30ch]">
              Frutos do mar na praia da Armação, sul de Florianópolis.
            </p>
            <a
              data-apoio
              data-anima
              href="tel:+554832375217"
              className="mt-1 inline-block py-2 text-lampiao underline underline-offset-4"
            >
              Ligar para (48) 3237-5217
            </a>
          </div>

          <div data-indicador aria-hidden="true" className="parado:hidden">
            <div data-apoio data-anima className="flex items-end gap-3">
              <span className="text-sm">Desça</span>
              <span className="block h-14 w-0.5 overflow-hidden bg-espuma/25">
                <span data-gota className="block h-1/2 w-full bg-lampiao" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
