"use client";

import Image from "next/image";
import { useRef } from "react";
import { COM_MOVIMENTO, gsap, useGSAP } from "@/lib/gsap";

const PRATOS = [
  "Sequência de camarão",
  "Casquinha de siri",
  "Camarão à parmegiana",
  "Anéis de lula à milanesa",
  "Mix de frutos do mar",
];

// Trechos do scroll em que cada plano fica em cena.
// Nos intervalos não há texto: só a câmera se move.
const CENAS = [
  { entra: 0.001, sai: 0.25 },
  { entra: 0.38, sai: 0.6 },
  { entra: 0.75, sai: 1 },
];

export function Camera() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(raiz);

      mm.add(COM_MOVIMENTO, () => {
        const planos = gsap.utils.toArray<HTMLElement>(
          "[data-plano]",
          raiz.current,
        );

        // Entradas em tempo real: 0,2 s entre elementos, em qualquer
        // velocidade de scroll.
        const entradas = planos.map((plano) =>
          gsap.timeline({ paused: true }).fromTo(
            plano.querySelectorAll("[data-anima]"),
            { autoAlpha: 0, y: 72 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              stagger: 0.2,
            },
          ),
        );

        let atual = -1;
        const cortarPara = (progresso: number) => {
          const proximo = CENAS.findIndex(
            ({ entra, sai }) => progresso >= entra && progresso <= sai,
          );
          if (proximo === atual) return;
          entradas[atual]?.timeScale(3).reverse();
          entradas[proximo]?.timeScale(1).play();
          atual = proximo;
        };

        // Câmera: presa ao scroll, com 1,2 s de inércia.
        const camera = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: raiz.current,
            start: "top top",
            end: "+=380%",
            pin: true,
            scrub: 1.2,
            onUpdate: ({ progress }) => cortarPara(progress),
            onRefresh: ({ progress }) => cortarPara(progress),
          },
        });

        camera
          // Plano 1: fechado no barco, quase parado.
          .fromTo(
            "[data-lente]",
            { scale: 1.8, rotation: -2 },
            { scale: 1.68, rotation: -1.6, duration: 0.25 },
            0,
          )
          // Recuo: a baía inteira aparece.
          .to("[data-lente]", {
            scale: 1.06,
            rotation: 0,
            duration: 0.15,
            ease: "sine.inOut",
          }, 0.25)
          .to("[data-lente]", { scale: 1, duration: 0.2 }, 0.4)
          // Grua: a câmera desce para dentro da água.
          .to("[data-grua]", {
            yPercent: -100,
            duration: 0.18,
            ease: "sine.inOut",
          }, 0.6)
          // Completa a linha do tempo até 1, para as marcas baterem.
          .to({}, { duration: 0.22 }, 0.78);

        // Profundidade: o texto deriva em outra velocidade que a foto.
        planos.forEach((plano, i) => {
          const { entra, sai } = CENAS[i];
          camera.fromTo(
            plano,
            { y: 36 },
            { y: i === planos.length - 1 ? 0 : -36, duration: sai - entra },
            entra,
          );
        });
      });
    },
    { scope: raiz },
  );

  const plano =
    "absolute inset-0 flex flex-col px-5 py-16 md:px-10 parado:relative parado:min-h-svh";
  const frase =
    "font-titulo text-[clamp(3.5rem,10vw,10rem)] leading-[0.9] font-semibold text-balance";

  return (
    <section
      ref={raiz}
      aria-label="O restaurante"
      className="relative isolate h-svh min-h-[34rem] overflow-hidden bg-abismo parado:h-auto"
    >
      <div
        data-grua
        className="absolute inset-0 -z-10 parado:bottom-auto parado:h-svh"
      >
        {/* O barco está em 68,5% x 60% da foto. Usar o mesmo ponto no corte e
            na origem mantém o zoom centrado nele em qualquer tela. */}
        <div data-lente className="absolute inset-0 origin-[68.5%_60%]">
          <Image
            src="/armacao.jpg"
            alt="Barco de pesca com uma luz acesa no mar, ao amanhecer"
            fill
            sizes="(orientation: portrait) 180svh, 100vw"
            className="object-cover object-[68.5%_60%]"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-abismo via-abismo/35 to-abismo/45" />
      </div>

      <div data-plano className={plano}>
        <h2 data-anima className={frase}>
          Armação
        </h2>
        <p data-anima className="mt-4 max-w-[26ch] text-xl md:text-2xl">
          Praia de barco na água e rede no mar, no sul da Ilha.
        </p>
      </div>

      <div data-plano className={`${plano} justify-end`}>
        <h2 data-anima className={frase}>
          Casa de família.
        </h2>
        <p data-anima className={`${frase} text-lampiao`}>
          Mesa cheia.
        </p>
        <p data-anima className="mt-5 max-w-[34ch] text-xl md:text-2xl">
          Almoço de quarta a domingo, das 11h30 às 16h30.
        </p>
      </div>

      <div
        data-plano
        className={`${plano} justify-center gap-8 md:flex-row md:items-end md:justify-between`}
      >
        <div>
          <h2 data-anima className="mb-4 text-lg text-lampiao">
            Para pedir na Armação
          </h2>
          <ul className="font-titulo text-[clamp(2.25rem,min(6.5vw,11svh),6.5rem)] leading-[1.05] font-semibold">
            {PRATOS.map((prato) => (
              <li key={prato} data-anima>
                {prato}
              </li>
            ))}
          </ul>
        </div>
        <address
          data-anima
          className="shrink-0 text-base leading-relaxed not-italic md:text-lg"
        >
          R. Noboru Odá, 56, Armação
          <br />
          Florianópolis, SC
          <br />
          <a
            href="tel:+554832375217"
            className="inline-block py-2 text-lampiao underline underline-offset-4"
          >
            Ligar para (48) 3237-5217
          </a>
        </address>
      </div>
    </section>
  );
}
