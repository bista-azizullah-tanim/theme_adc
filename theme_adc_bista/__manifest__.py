{
    "name": "ADC Bista Theme",
    "summary": "Website theme for ADC Tracks",
    "description": """
ADC Bista website theme with homepage snippets.
    """,
    "version": "19.0.1.0.0",
    "category": "Theme/Website",
    "author": "Bista Solutions Ltd",
    "company": "Bista Solutions Ltd",
    "maintainer": "Bista Solutions Ltd",
    "website": "https://www.bistasolutions.com/",
    "license": "LGPL-3",
    "depends": ["website", "website_blog", "html_builder"],
    "data": [
        "views/layout.xml",
        "views/snippets/adc_snippets.xml",
        "views/snippets/s_adc_news.xml",
    ],
    "assets": {
        "web._assets_primary_variables": [
            ("prepend", "theme_adc_bista/static/src/scss/primary_variables.scss"),
        ],
        "web.assets_frontend": [
            "theme_adc_bista/static/src/scss/theme_adc.scss",
            "theme_adc_bista/static/src/interactions/**/*",
        ],
        "website.website_builder_assets": [
            (
                "after",
                "website_blog/static/src/website_builder/**/*",
                "theme_adc_bista/static/src/website_builder/dynamic_snippet_adc_news_option.js",
            ),
        ],
    },
    "installable": True,
    "application": False,
}
