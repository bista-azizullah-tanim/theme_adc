import { patch } from "@web/core/utils/patch";
import { BlogPosts } from "@website_blog/snippets/s_blog_posts/blog_posts";

const ADC_TEMPLATE_KEY = "theme_adc_bista.dynamic_filter_template_blog_post_adc_news";

patch(BlogPosts.prototype, {
    setup() {
        super.setup();
        if (this.el.classList.contains("s_blog_post_adc_news")) {
            if (document.body.classList.contains("editor_enable")) {
                this.withSample = true;
            }
        }
    },

    async willStart() {
        if (this.el.classList.contains("s_blog_post_adc_news")) {
            if (!this.el.dataset.templateKey) {
                this.el.dataset.templateKey = ADC_TEMPLATE_KEY;
            }
            if (!this.el.dataset.numberOfRecords) {
                this.el.dataset.numberOfRecords = "4";
            }
            if (!this.el.dataset.filterByBlogId) {
                this.el.dataset.filterByBlogId = "-1";
            }
        }
        await super.willStart(...arguments);
    },
});
