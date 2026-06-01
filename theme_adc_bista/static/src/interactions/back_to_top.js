/** @odoo-module **/

import { Interaction } from "@web/public/interaction";
import { registry } from "@web/core/registry";
import { getScrollingElement, getScrollingTarget } from "@web/core/utils/scrolling";
import { throttleForAnimation } from "@web/core/utils/timing";

export class AdcBackToTop extends Interaction {
    static selector = ".s_adc_back_to_top";

    dynamicContent = {
        _root: {
            "t-on-click": this.onClick,
            "t-att-class": () => ({ "is-visible": this.isVisible }),
        },
    };

    setup() {
        const doc = this.el.ownerDocument;
        this.scrollElement = getScrollingElement(doc);
        this.scrollTarget = getScrollingTarget(this.scrollElement);
        this.isVisible = false;
        this.onScroll = throttleForAnimation(this.updateVisibility.bind(this));
    }

    start() {
        this.scrollTarget.addEventListener("scroll", this.onScroll, { passive: true });
        this.registerCleanup(() =>
            this.scrollTarget.removeEventListener("scroll", this.onScroll)
        );
        this.updateVisibility();
    }

    updateVisibility() {
        const scrollTop = this.scrollElement.scrollTop;
        const visible = scrollTop > 400;
        if (visible !== this.isVisible) {
            this.isVisible = visible;
            this.updateContent();
        }
    }

    onClick(ev) {
        ev.preventDefault();
        const doc = this.el.ownerDocument;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior = reducedMotion ? "auto" : "smooth";

        if (this.scrollTarget === doc.defaultView) {
            doc.defaultView.scrollTo({ top: 0, left: 0, behavior });
        } else {
            this.scrollElement.scrollTo({ top: 0, left: 0, behavior });
        }
    }
}

registry.category("public.interactions").add(
    "theme_adc_bista.back_to_top",
    AdcBackToTop
);
