/** @odoo-module **/

import { Interaction } from "@web/public/interaction";
import { registry } from "@web/core/registry";

export class AdcCategoryCards extends Interaction {
    static selector = ".s_adc_categories_featured";

    dynamicContent = {
        ".s_adc_category_card": {
            "t-on-mouseenter": this.onCardEnter,
            "t-on-focus": this.onCardEnter,
        },
    };

    onCardEnter(ev) {
        const card = ev.currentTarget;
        this.el.querySelectorAll(".s_adc_category_card").forEach((c) => {
            c.classList.remove("is-highlight");
        });
        card.classList.add("is-highlight");
    }
}

registry.category("public.interactions").add(
    "theme_adc_bista.category_cards",
    AdcCategoryCards
);
