import { patch } from "@web/core/utils/patch";
import { DynamicSnippetBlogPostsOption } from "@website_blog/website_builder/dynamic_snippet_blog_posts_option";

const ADC_TEMPLATE_KEY = "theme_adc_bista.dynamic_filter_template_blog_post_adc_news";

patch(DynamicSnippetBlogPostsOption.prototype, {
    showTeaserOption() {
        return (
            super.showTeaserOption(...arguments) ||
            this.templateKeyState.templateKey === ADC_TEMPLATE_KEY
        );
    },
    showDateOption() {
        return (
            super.showDateOption(...arguments) ||
            this.templateKeyState.templateKey === ADC_TEMPLATE_KEY
        );
    },
    showCategoryOption() {
        return (
            super.showCategoryOption(...arguments) ||
            this.templateKeyState.templateKey === ADC_TEMPLATE_KEY
        );
    },
});
