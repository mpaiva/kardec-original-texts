// Made by scripts/build.mjs from the files in tokens/. Change those, not this file.
package dev.kardec.design

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

enum class KardecMode { Light, Dark, Paper, ContrastLight, ContrastDark }

enum class KardecAccent { Plum, Spirits, Mediums, Gospel, Heaven, Genesis, WhatIs }

@Immutable
data class KardecColors(
    /** Page background. Text on it: ink, ink-soft, accent, success, warning, danger. */
    val surface: Color,
    /** Quiet areas on the page: notes, explanations, the opened passage. Text on it: ink, ink-soft, accent. */
    val surfaceSoft: Color,
    /** Sheets, dialogs, menus and toasts that sit above the page. Text on it: ink, ink-soft, accent. */
    val surfaceRaised: Color,
    /** The colored band behind the top bar and the opening of the home page. Text on it: ink, accent. */
    val band: Color,
    /** The shelf board under the books, and the footer. Text on it: on-shelf. */
    val shelf: Color,
    /** Behind the words a search found. Text on it: ink. */
    val highlight: Color,
    /** Main text and headings, on surface, surface-soft, surface-raised, band and highlight. */
    val ink: Color,
    /** Second-level text: notes, editions, captions and placeholders. On surface, surface-soft and surface-raised, not on band. */
    val inkSoft: Color,
    /** Text and links on shelf. */
    val onShelf: Color,
    /** Thin divider between rows. Decoration only: never the only sign that something is a control. */
    val line: Color,
    /** Border of fields and outline buttons. At least 3:1 on surface, surface-soft and band. */
    val lineControl: Color,
    /** Links, the main button and the selected state. On surface, surface-soft, surface-raised and band. */
    val accent: Color,
    /** The main button while the pointer is over it or it is pressed. */
    val accentHover: Color,
    /** Text and icons on accent and accent-hover. */
    val onAccent: Color,
    /** The focus ring. At least 3:1 on surface, surface-soft, surface-raised and band. */
    val focus: Color,
    /** Checked and confirmed: a quote that matches the book. Always with an icon and words. On surface, surface-soft and success-soft. */
    val success: Color,
    /** Background of a success message. Text on it: ink, success. */
    val successSoft: Color,
    /** Needs care: an AI translation nobody has checked. Always with an icon and words. On surface, surface-soft and warning-soft. */
    val warning: Color,
    /** Background of a warning message. Text on it: ink, warning. */
    val warningSoft: Color,
    /** Something failed or will be removed. Always with an icon and words. On surface, surface-soft and danger-soft. */
    val danger: Color,
    /** Background of an error message. Text on it: ink, danger. */
    val dangerSoft: Color,
)

private fun colors(vararg v: Long) = KardecColors(Color(v[0]), Color(v[1]), Color(v[2]), Color(v[3]), Color(v[4]), Color(v[5]), Color(v[6]), Color(v[7]), Color(v[8]), Color(v[9]), Color(v[10]), Color(v[11]), Color(v[12]), Color(v[13]), Color(v[14]), Color(v[15]), Color(v[16]), Color(v[17]), Color(v[18]), Color(v[19]), Color(v[20]))

fun kardecColors(mode: KardecMode = KardecMode.Light, accent: KardecAccent = KardecAccent.Plum): KardecColors = when (mode) {
    KardecMode.Light -> when (accent) {
        KardecAccent.Plum -> colors(0xFFFFFFFF, 0xFFFBE6E3, 0xFFFFFFFF, 0xFFF3B9B5, 0xFF8C3B52, 0xFFF3B9B5, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF6A1F7A, 0xFF4F1360, 0xFFFFFFFF, 0xFF6A1F7A, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
        KardecAccent.Spirits -> colors(0xFFFFFFFF, 0xFFFAE8EA, 0xFFFFFFFF, 0xFFEEBFC4, 0xFF7A1F33, 0xFFEEBFC4, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
        KardecAccent.Mediums -> colors(0xFFFFFFFF, 0xFFE6EDFA, 0xFFFFFFFF, 0xFFB9CDF0, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
        KardecAccent.Gospel -> colors(0xFFFFFFFF, 0xFFE3F2EC, 0xFFFFFFFF, 0xFFB3D9C9, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
        KardecAccent.Heaven -> colors(0xFFFFFFFF, 0xFFF0EAFA, 0xFFFFFFFF, 0xFFD3C2EE, 0xFF4B2A72, 0xFFD3C2EE, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
        KardecAccent.Genesis -> colors(0xFFFFFFFF, 0xFFFBEFDD, 0xFFFFFFFF, 0xFFF2D3A8, 0xFF8A4A14, 0xFFF2D3A8, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
        KardecAccent.WhatIs -> colors(0xFFFFFFFF, 0xFFEFEEF3, 0xFFFFFFFF, 0xFFD6D3DE, 0xFF22202B, 0xFFD6D3DE, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA)
    }
    KardecMode.Dark -> when (accent) {
        KardecAccent.Plum -> colors(0xFF1B0F20, 0xFF2C1731, 0xFF2C1731, 0xFF5A2440, 0xFF2A1024, 0xFF5A2440, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFE9A3E0, 0xFFF4C4EE, 0xFF2A1230, 0xFFE9A3E0, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
        KardecAccent.Spirits -> colors(0xFF1B0F20, 0xFF2F1520, 0xFF2C1731, 0xFF5C1D2D, 0xFF2D0D16, 0xFF5C1D2D, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFF5A8B4, 0xFFFBCDD4, 0xFF2A1230, 0xFFF5A8B4, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
        KardecAccent.Mediums -> colors(0xFF1B0F20, 0xFF1A2540, 0xFF2C1731, 0xFF1F3560, 0xFF0E1A33, 0xFF1F3560, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFA9C4F5, 0xFFCFDEFA, 0xFF2A1230, 0xFFA9C4F5, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
        KardecAccent.Gospel -> colors(0xFF1B0F20, 0xFF162D27, 0xFF2C1731, 0xFF1B4A3D, 0xFF0B231C, 0xFF1B4A3D, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFF8FD3BB, 0xFFBBE6D7, 0xFF2A1230, 0xFF8FD3BB, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
        KardecAccent.Heaven -> colors(0xFF1B0F20, 0xFF281C3A, 0xFF2C1731, 0xFF3F2A5E, 0xFF1C1030, 0xFF3F2A5E, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFC9B0F0, 0xFFDFD0F7, 0xFF2A1230, 0xFFC9B0F0, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
        KardecAccent.Genesis -> colors(0xFF1B0F20, 0xFF2F2117, 0xFF2C1731, 0xFF553212, 0xFF29170A, 0xFF553212, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFEEBB85, 0xFFF6D8B6, 0xFF2A1230, 0xFFEEBB85, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
        KardecAccent.WhatIs -> colors(0xFF1B0F20, 0xFF26232D, 0xFF2C1731, 0xFF3A3648, 0xFF0F0E14, 0xFF3A3648, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFCFCADF, 0xFFE4E1EE, 0xFF2A1230, 0xFFCFCADF, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824)
    }
    KardecMode.Paper -> when (accent) {
        KardecAccent.Plum -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFF3B9B5, 0xFF8C3B52, 0xFFF3B9B5, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF6A1F7A, 0xFF4F1360, 0xFFFFFFFF, 0xFF6A1F7A, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
        KardecAccent.Spirits -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFEEBFC4, 0xFF7A1F33, 0xFFEEBFC4, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
        KardecAccent.Mediums -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFB9CDF0, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
        KardecAccent.Gospel -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFB3D9C9, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
        KardecAccent.Heaven -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFD3C2EE, 0xFF4B2A72, 0xFFD3C2EE, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
        KardecAccent.Genesis -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFF2D3A8, 0xFF8A4A14, 0xFFF2D3A8, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
        KardecAccent.WhatIs -> colors(0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFD6D3DE, 0xFF22202B, 0xFFD6D3DE, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9)
    }
    KardecMode.ContrastLight -> colors(0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFF2A1230, 0xFFFFE08A, 0xFF000000, 0xFF3A2540, 0xFFFFFFFF, 0xFF5C4A62, 0xFF000000, 0xFF4F1360, 0xFF2A1230, 0xFFFFFFFF, 0xFF4F1360, 0xFF0B4A2A, 0xFFFFFFFF, 0xFF563300, 0xFFFFFFFF, 0xFF7D0A1E, 0xFFFFFFFF)
    KardecMode.ContrastDark -> colors(0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF5A2440, 0xFFFFFFFF, 0xFFE6D5E8, 0xFFFFFFFF, 0xFFB9A3BA, 0xFFFFFFFF, 0xFFFFC2F7, 0xFFFFE3FB, 0xFF1B0014, 0xFFFFC2F7, 0xFFA6F0C5, 0xFF000000, 0xFFFFD68A, 0xFF000000, 0xFFFFC0C8, 0xFF000000)
}

/** The same in every mode. */
object KardecFixed {
    /** Cloth cover of The Spirits' Book. Text on it: gilt. The same in every mode. */
    val clothSpirits = Color(0xFF7A1F33)
    /** Cloth cover of The Mediums' Book. Text on it: gilt. The same in every mode. */
    val clothMediums = Color(0xFF1F3F7A)
    /** Cloth cover of The Gospel According to Spiritism. Text on it: gilt. The same in every mode. */
    val clothGospel = Color(0xFF1D5A4A)
    /** Cloth cover of Heaven and Hell. Text on it: gilt. The same in every mode. */
    val clothHeaven = Color(0xFF4B2A72)
    /** Cloth cover of Genesis. Text on it: gilt. The same in every mode. */
    val clothGenesis = Color(0xFF8A4A14)
    /** Cloth cover of What Is Spiritism. Text on it: gilt. The same in every mode. */
    val clothWhatIs = Color(0xFF22202B)
    /** Lettering and frame on every cloth cover. Never on the page. */
    val gilt = Color(0xFFF7DFA6)
    /** Behind a dialog or bottom sheet. */
    val scrim = Color(0x991B0F20)
}

object KardecSpace {
    /** Between an icon and its word. */
    val s1 = 4.dp
    /** Between controls in a row. */
    val s2 = 8.dp
    /** Inside fields and rows. */
    val s3 = 12.dp
    /** Inside notes and cards, and the page edge on phones. */
    val s4 = 16.dp
    /** Between two short links. */
    val s5 = 20.dp
    /** Between groups in a page. */
    val s6 = 24.dp
    /** Page edge on wide screens. */
    val s8 = 32.dp
    /** Between sections on phones. */
    val s10 = 40.dp
    /** Between sections on wide screens. */
    val s14 = 56.dp
    /** Under the last thing on a page. */
    val s16 = 64.dp
}

object KardecRadius {
    /** Book corners and marked text. */
    val sm = 2.dp
    /** Buttons, fields and notes. */
    val md = 4.dp
    /** Dialogs and bottom sheets. */
    val lg = 12.dp
    /** Switches, filter chips and round buttons. */
    val full = 999.dp
}

object KardecSize {
    /** Smallest height and width of anything you tap. */
    val target = 44.dp
    /** Height of buttons and fields. */
    val control = 44.dp
    /** Height of the main question field. */
    val controlLg = 52.dp
    /** Space above and below the words in a list row. */
    val row = 12.dp
    /** Icons beside words. */
    val icon = 20.dp
    /** Icons in bars and round buttons. */
    val iconLg = 24.dp
    /** Widest column of book text. */
    val measure = 740.dp
    /** Widest page. */
    val page = 1120.dp
    /** Dividers. */
    val border = 1.dp
    /** Fields and outline buttons. */
    val borderControl = 1.5.dp
    /** Thickness of the focus ring. */
    val focus = 3.dp
}

/** Milliseconds. Skip movement when the person turned animations off. */
object KardecDuration {
    const val fast = 120
    const val base = 200
    const val slow = 320
}

/** Pass the three font families made from the files in fonts/. */
class KardecType(display: FontFamily, ui: FontFamily, read: FontFamily) {
    /** The one big line on a home or book page. */
    val display = TextStyle(fontFamily = display, fontSize = 34.sp, lineHeight = 1.08.em, fontWeight = FontWeight.W700)
    /** Page title. */
    val title1 = TextStyle(fontFamily = display, fontSize = 30.sp, lineHeight = 1.12.em, fontWeight = FontWeight.W700)
    /** Section heading. */
    val title2 = TextStyle(fontFamily = display, fontSize = 24.sp, lineHeight = 1.2.em, fontWeight = FontWeight.W700)
    /** Small heading. */
    val title3 = TextStyle(fontFamily = display, fontSize = 21.sp, lineHeight = 1.25.em, fontWeight = FontWeight.W700)
    /** Topic names and chapter titles in lists. */
    val topic = TextStyle(fontFamily = display, fontSize = 19.sp, lineHeight = 1.3.em, fontWeight = FontWeight.W400)
    /** The sentence under a page title. */
    val lead = TextStyle(fontFamily = ui, fontSize = 17.sp, lineHeight = 1.5.em, fontWeight = FontWeight.W400)
    /** Interface text and explanations. */
    val body = TextStyle(fontFamily = ui, fontSize = 16.sp, lineHeight = 1.55.em, fontWeight = FontWeight.W400)
    /** Main buttons and field labels. */
    val label = TextStyle(fontFamily = ui, fontSize = 16.sp, lineHeight = 1.25.em, fontWeight = FontWeight.W600)
    /** Editions, captions and notes. The smallest text allowed. */
    val small = TextStyle(fontFamily = ui, fontSize = 14.sp, lineHeight = 1.45.em, fontWeight = FontWeight.W400)
    /** Labels in the phone tab bar and actions under a passage. */
    val tab = TextStyle(fontFamily = ui, fontSize = 14.sp, lineHeight = 1.2.em, fontWeight = FontWeight.W500)
    /** The words of the books. The reader can scale it from 0.85 to 1.5. */
    val reading = TextStyle(fontFamily = read, fontSize = 18.sp, lineHeight = 1.65.em, fontWeight = FontWeight.W400)
    /** Kardec's notes inside a passage. */
    val readingNote = TextStyle(fontFamily = read, fontSize = 16.sp, lineHeight = 1.6.em, fontWeight = FontWeight.W400)
    /** The chapter summary printed under a title. */
    val readingSummary = TextStyle(fontFamily = read, fontSize = 18.sp, lineHeight = 1.65.em, fontWeight = FontWeight.W400, fontStyle = FontStyle.Italic)
}
