"use client";

// Єдина точка підключення GSAP. Усі анімації імпортують звідси:
// import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
// Плагіни реєструємо один раз тут, а не в кожному компоненті.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
