# -*- coding: utf-8 -*-
from odoo import models


class ThemeAdcBista(models.AbstractModel):
    _inherit = "theme.utils"

    def _theme_adc_bista_post_copy(self, mod):
        """Theme hook — header/footer left to default Odoo templates."""
        pass
