"use client";

import Lenis from "lenis";
import { COM_MOVIMENTO, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function SmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(COM_MOVIMENTO, () => {
      // lerp baixo dá peso ao scroll, como uma câmera em trilho.
      const lenis = new Lenis({ autoRaf: false, lerp: 0.075 });
      const quadro = (tempo: number) => lenis.raf(tempo * 1000);

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(quadro);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(quadro);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
  });

  return null;
}
