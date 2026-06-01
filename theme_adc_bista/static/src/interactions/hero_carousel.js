/** @odoo-module **/

import { Interaction } from "@web/public/interaction";
import { registry } from "@web/core/registry";

const AUTOPLAY_MS = 7000;

export class AdcHeroCarousel extends Interaction {
    static selector = ".s_adc_hero_carousel";

    dynamicContent = {
        ".s_adc_hero__arrow--prev": { "t-on-click": this.onPrev },
        ".s_adc_hero__arrow--next": { "t-on-click": this.onNext },
        ".s_adc_hero__dot": { "t-on-click": this.onDotClick },
        _root: {
            "t-on-mouseenter": this.onMouseEnter,
            "t-on-mouseleave": this.onMouseLeave,
            "t-on-touchstart": this.onTouchStart,
            "t-on-touchend": this.onTouchEnd,
        },
    };

    setup() {
        this.current = 0;
        this.autoplayTimer = null;
        this.touchStartX = 0;
        this.prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        this.slides = [];
        this.dots = [];
    }

    start() {
        this.slides = [...this.el.querySelectorAll(".s_adc_hero__slide")];
        this.dots = [...this.el.querySelectorAll(".s_adc_hero__dot")];
        if (!this.slides.length) {
            return;
        }
        this.goTo(0);
        this.startAutoplay();
    }

    destroy() {
        this.stopAutoplay();
    }

    goTo(index) {
        const total = this.slides.length;
        if (!total) {
            return;
        }
        this.current = ((index % total) + total) % total;
        this.slides.forEach((slide, i) => {
            slide.classList.toggle("is-active", i === this.current);
            slide.setAttribute("aria-hidden", i !== this.current ? "true" : "false");
        });
        this.dots.forEach((dot, i) => {
            dot.classList.toggle("is-active", i === this.current);
            dot.setAttribute("aria-selected", i === this.current ? "true" : "false");
        });
    }

    next() {
        this.goTo(this.current + 1);
    }

    prev() {
        this.goTo(this.current - 1);
    }

    startAutoplay() {
        if (this.prefersReducedMotion) {
            return;
        }
        this.stopAutoplay();
        this.autoplayTimer = window.setInterval(() => this.next(), AUTOPLAY_MS);
    }

    stopAutoplay() {
        if (this.autoplayTimer) {
            window.clearInterval(this.autoplayTimer);
            this.autoplayTimer = null;
        }
    }

    onPrev(ev) {
        ev.preventDefault();
        this.prev();
        this.startAutoplay();
    }

    onNext(ev) {
        ev.preventDefault();
        this.next();
        this.startAutoplay();
    }

    onDotClick(ev) {
        ev.preventDefault();
        const index = this.dots.indexOf(ev.currentTarget);
        if (index >= 0) {
            this.goTo(index);
            this.startAutoplay();
        }
    }

    onMouseEnter() {
        this.stopAutoplay();
    }

    onMouseLeave() {
        this.startAutoplay();
    }

    onTouchStart(ev) {
        this.touchStartX = ev.changedTouches[0].clientX;
    }

    onTouchEnd(ev) {
        const touch = ev.changedTouches[0];
        const deltaX = touch.clientX - this.touchStartX;
        if (Math.abs(deltaX) < 50) {
            return;
        }
        if (deltaX < 0) {
            this.next();
        } else {
            this.prev();
        }
        this.startAutoplay();
    }
}

registry.category("public.interactions").add(
    "theme_adc_bista.hero_carousel",
    AdcHeroCarousel
);
