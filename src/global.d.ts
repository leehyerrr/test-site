// Declare Swiper globally
import Swiper from "swiper";

// Extend the global window object to include gsap
import gsap from "gsap";

declare global {
  interface Window {
    Swiper: typeof Swiper;
    gsap: typeof gsap;
  }
}

export {};
