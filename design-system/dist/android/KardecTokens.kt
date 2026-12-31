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

/** The mode to use for the settings of the device, for example kardecMode(isSystemInDarkTheme()). */
fun kardecMode(dark: Boolean, highContrast: Boolean = false): KardecMode = when {
    highContrast -> if (dark) KardecMode.ContrastDark else KardecMode.ContrastLight
    else -> if (dark) KardecMode.Dark else KardecMode.Light
}

enum class KardecAccent { Blue, Spirits, Mediums, Gospel, Heaven, Genesis, WhatIs }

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

fun kardecColors(mode: KardecMode = KardecMode.Light, accent: KardecAccent = KardecAccent.Blue): KardecColors = when (mode) {
    KardecMode.Light -> when (accent) {
        KardecAccent.Blue -> colors(0xFFFFFFFF, 0xFFEAF1F9, 0xFFFFFFFF, 0xFFEAF1F9, 0xFF0C3F78, 0xFFC6DAF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF1565C0, 0xFF11529C, 0xFFFFFFFF, 0xFF1565C0, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Spirits -> colors(0xFFFFFFFF, 0xFFFAE8EA, 0xFFFFFFFF, 0xFFFAE8EA, 0xFF7A1F33, 0xFFEEBFC4, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Mediums -> colors(0xFFFFFFFF, 0xFFE6EDFA, 0xFFFFFFFF, 0xFFE6EDFA, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Gospel -> colors(0xFFFFFFFF, 0xFFE3F2EC, 0xFFFFFFFF, 0xFFE3F2EC, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Heaven -> colors(0xFFFFFFFF, 0xFFF0EAFA, 0xFFFFFFFF, 0xFFF0EAFA, 0xFF4B2A72, 0xFFD3C2EE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Genesis -> colors(0xFFFFFFFF, 0xFFFBEFDD, 0xFFFFFFFF, 0xFFFBEFDD, 0xFF8A4A14, 0xFFF2D3A8, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.WhatIs -> colors(0xFFFFFFFF, 0xFFEFEEF3, 0xFFFFFFFF, 0xFFEFEEF3, 0xFF22202B, 0xFFD6D3DE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
    }
    KardecMode.Dark -> when (accent) {
        KardecAccent.Blue -> colors(0xFF0F1111, 0xFF22262B, 0xFF22262B, 0xFF082C54, 0xFF0C3F78, 0xFF0C3F78, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFA3C2E6, 0xFFC6DAF0, 0xFF0F1111, 0xFFA3C2E6, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
        KardecAccent.Spirits -> colors(0xFF0F1111, 0xFF2F1520, 0xFF22262B, 0xFF5C1D2D, 0xFF2D0D16, 0xFF5C1D2D, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFF5A8B4, 0xFFFBCDD4, 0xFF0F1111, 0xFFF5A8B4, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
        KardecAccent.Mediums -> colors(0xFF0F1111, 0xFF1A2540, 0xFF22262B, 0xFF1F3560, 0xFF0E1A33, 0xFF1F3560, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFA9C4F5, 0xFFCFDEFA, 0xFF0F1111, 0xFFA9C4F5, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
        KardecAccent.Gospel -> colors(0xFF0F1111, 0xFF162D27, 0xFF22262B, 0xFF1B4A3D, 0xFF0B231C, 0xFF1B4A3D, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFF8FD3BB, 0xFFBBE6D7, 0xFF0F1111, 0xFF8FD3BB, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
        KardecAccent.Heaven -> colors(0xFF0F1111, 0xFF281C3A, 0xFF22262B, 0xFF3F2A5E, 0xFF1C1030, 0xFF3F2A5E, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFC9B0F0, 0xFFDFD0F7, 0xFF0F1111, 0xFFC9B0F0, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
        KardecAccent.Genesis -> colors(0xFF0F1111, 0xFF2F2117, 0xFF22262B, 0xFF553212, 0xFF29170A, 0xFF553212, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFEEBB85, 0xFFF6D8B6, 0xFF0F1111, 0xFFEEBB85, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
        KardecAccent.WhatIs -> colors(0xFF0F1111, 0xFF26232D, 0xFF22262B, 0xFF3A3648, 0xFF0F0E14, 0xFF3A3648, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFCFCADF, 0xFFE4E1EE, 0xFF0F1111, 0xFFCFCADF, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C)
    }
    KardecMode.Paper -> when (accent) {
        KardecAccent.Blue -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFF4F1EA, 0xFF0C3F78, 0xFFC6DAF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF1565C0, 0xFF11529C, 0xFFFFFFFF, 0xFF1565C0, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Spirits -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFFAE8EA, 0xFF7A1F33, 0xFFEEBFC4, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Mediums -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFE6EDFA, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Gospel -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFE3F2EC, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Heaven -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFF0EAFA, 0xFF4B2A72, 0xFFD3C2EE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.Genesis -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFFBEFDD, 0xFF8A4A14, 0xFFF2D3A8, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
        KardecAccent.WhatIs -> colors(0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFEFEEF3, 0xFF22202B, 0xFFD6D3DE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB)
    }
    KardecMode.ContrastLight -> colors(0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFF082C54, 0xFFFFE97A, 0xFF000000, 0xFF22262B, 0xFFFFFFFF, 0xFF5F6368, 0xFF000000, 0xFF0C3F78, 0xFF082C54, 0xFFFFFFFF, 0xFF0C3F78, 0xFF10542B, 0xFFFFFFFF, 0xFF583200, 0xFFFFFFFF, 0xFF721612, 0xFFFFFFFF)
    KardecMode.ContrastDark -> colors(0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF0C3F78, 0xFFFFFFFF, 0xFFE6E2D9, 0xFFFFFFFF, 0xFFAEAAA2, 0xFFFFFFFF, 0xFFC6DAF0, 0xFFEAF1F9, 0xFF000000, 0xFFC6DAF0, 0xFFC8E3D3, 0xFF000000, 0xFFF1DEC1, 0xFF000000, 0xFFEDCAC8, 0xFF000000)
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
    val scrim = Color(0x8C000000)
}

object KardecSpace {
    /** Between an icon and its word. */
    val s2xs = 4.dp
    /** Between controls in a row. */
    val xs = 8.dp
    /** Inside fields and rows. */
    val sm = 12.dp
    /** Inside notes and cards, and the page edge on phones. */
    val md = 16.dp
    /** Between groups in a page, and the sides of a button. */
    val lg = 24.dp
    /** Between larger groups. */
    val xl = 32.dp
    /** Between sections. */
    val s2xl = 48.dp
    /** Under the last thing on a page. */
    val s3xl = 64.dp
    /** Around the opening of a wide page. */
    val s4xl = 96.dp
}

object KardecRhythm {
    /** Between paragraphs. */
    val paragraph = 16.dp
    /** Between a label and its field. */
    val label = 8.dp
    /** Between blocks inside a section. */
    val block = 24.dp
    /** Above a subheading. Always larger than the gap below. */
    val headingAbove = 32.dp
    /** Between a heading and what it introduces. */
    val headingBelow = 12.dp
    /** Between sections of a page. */
    val section = 48.dp
    /** Under the last section of a page. */
    val page = 64.dp
}

object KardecLayout {
    /** Page edge, on a compact screen. */
    val gutterCompact = 16.dp
    /** Page edge, on a medium screen. */
    val gutterMedium = 24.dp
    /** Page edge, on a expanded screen. */
    val gutterExpanded = 40.dp
    /** Page edge, on a wide screen. */
    val gutterWide = 56.dp
    /** Between sections, on a compact screen. */
    val sectionCompact = 48.dp
    /** Between sections, on a medium screen. */
    val sectionMedium = 56.dp
    /** Between sections, on a expanded screen. */
    val sectionExpanded = 64.dp
    /** Between sections, on a wide screen. */
    val sectionWide = 80.dp
    /** Between blocks in a section, on a compact screen. */
    val blockCompact = 24.dp
    /** Between blocks in a section, on a medium screen. */
    val blockMedium = 28.dp
    /** Between blocks in a section, on a expanded screen. */
    val blockExpanded = 32.dp
    /** Between blocks in a section, on a wide screen. */
    val blockWide = 40.dp
    /** Between the lines of a card or form, on a compact screen. */
    val stackCompact = 12.dp
    /** Between the lines of a card or form, on a medium screen. */
    val stackMedium = 12.dp
    /** Between the lines of a card or form, on a expanded screen. */
    val stackExpanded = 16.dp
    /** Between the lines of a card or form, on a wide screen. */
    val stackWide = 16.dp
    /** Between paragraphs, on a compact screen. */
    val paragraphCompact = 16.dp
    /** Between paragraphs, on a medium screen. */
    val paragraphMedium = 16.dp
    /** Between paragraphs, on a expanded screen. */
    val paragraphExpanded = 28.dp
    /** Between paragraphs, on a wide screen. */
    val paragraphWide = 28.dp
    /** Above a section heading, on a compact screen. */
    val headingAboveCompact = 32.dp
    /** Above a section heading, on a medium screen. */
    val headingAboveMedium = 40.dp
    /** Above a section heading, on a expanded screen. */
    val headingAboveExpanded = 48.dp
    /** Above a section heading, on a wide screen. */
    val headingAboveWide = 56.dp
    /** Under a section heading, on a compact screen. */
    val headingBelowCompact = 12.dp
    /** Under a section heading, on a medium screen. */
    val headingBelowMedium = 12.dp
    /** Under a section heading, on a expanded screen. */
    val headingBelowExpanded = 16.dp
    /** Under a section heading, on a wide screen. */
    val headingBelowWide = 16.dp
    /** Under the last section, on a compact screen. */
    val pageCompact = 64.dp
    /** Under the last section, on a medium screen. */
    val pageMedium = 72.dp
    /** Under the last section, on a expanded screen. */
    val pageExpanded = 88.dp
    /** Under the last section, on a wide screen. */
    val pageWide = 104.dp
    /** Widest line of text, on a compact screen. */
    val measureCompact = 560.dp
    /** Widest line of text, on a medium screen. */
    val measureMedium = 600.dp
    /** Widest line of text, on a expanded screen. */
    val measureExpanded = 640.dp
    /** Widest line of text, on a wide screen. */
    val measureWide = 680.dp
    /** Widest content, on a expanded screen. */
    val contentMaxExpanded = 1120.dp
    /** Widest content, on a wide screen. */
    val contentMaxWide = 1280.dp
}

object KardecRadius {
    /** Book corners and marked text. */
    val xs = 4.dp
    /** A small part inside a container. */
    val sm = 8.dp
    /** Fields, choices and rows. */
    val control = 8.dp
    /** Notes, messages, dialogs and sheets. */
    val container = 8.dp
    /** Large pictures. Not for containers. */
    val lg = 16.dp
    /** Large pictures. Not for containers. */
    val xl = 20.dp
    /** The frame around a whole app. Nothing inside it. */
    val shell = 28.dp
    /** Buttons, chips, switches and badges. */
    val pill = 999.dp
}

object KardecSize {
    /** Smallest height and width of anything you tap. */
    val target = 44.dp
    /** Height of buttons and fields. */
    val control = 44.dp
    /** Smallest control, for a mouse only. */
    val controlXs = 32.dp
    /** Small control, for a mouse only. */
    val controlSm = 40.dp
    /** Height of the main question field. */
    val controlLg = 48.dp
    /** Largest control, and the tab bar. */
    val controlXl = 56.dp
    /** Smallest height of a list or table row. */
    val rowMin = 44.dp
    /** Space above and below the words in a list row. For Kardec. */
    val row = 12.dp
    /** Icons beside words. For Kardec. */
    val icon = 20.dp
    /** Icons in bars and round buttons. For Kardec. */
    val iconLg = 24.dp
    /** Widest column of book text. */
    val measure = 680.dp
    /** Widest line of 16 px interface text. */
    val measureSm = 560.dp
    /** Bottom sheets and dialogs. */
    val containerSm = 480.dp
    /** Forms and the question field. */
    val containerMd = 720.dp
    /** Tables. */
    val containerLg = 960.dp
    /** Widest content of a desktop tool. */
    val containerXl = 1200.dp
    /** Widest page. */
    val page = 1120.dp
    /** Dividers. For Kardec. */
    val border = 1.dp
    /** Fields and outline buttons. */
    val borderControl = 1.dp
    /** Thickness of the focus ring. For Kardec. */
    val focus = 3.dp
}

/** Milliseconds. Skip movement when the person turned animations off. */
object KardecDuration {
    const val instant = 0
    const val fast = 150
    const val base = 250
    const val slow = 350
    const val deck = 450
    const val slower = 600
}

/** Pass the font families made from the files in fonts/app/. */
class KardecType(display: FontFamily, ui: FontFamily, read: FontFamily, mono: FontFamily) {
    /** The one big line on a home or book page. */
    val display = TextStyle(fontFamily = display, fontSize = 40.sp, lineHeight = 1.2.em, fontWeight = FontWeight.W800)
    /** Page title. */
    val title1 = TextStyle(fontFamily = display, fontSize = 32.sp, lineHeight = 1.25.em, fontWeight = FontWeight.W800)
    /** Section heading. */
    val title2 = TextStyle(fontFamily = display, fontSize = 24.sp, lineHeight = 1.3333.em, fontWeight = FontWeight.W800)
    /** Small heading. */
    val title3 = TextStyle(fontFamily = display, fontSize = 20.sp, lineHeight = 1.4.em, fontWeight = FontWeight.W800)
    /** Topic names and chapter titles in lists. */
    val topic = TextStyle(fontFamily = ui, fontSize = 18.sp, lineHeight = 1.5556.em, fontWeight = FontWeight.W500)
    /** The sentence under a page title. */
    val lead = TextStyle(fontFamily = ui, fontSize = 18.sp, lineHeight = 1.5556.em, fontWeight = FontWeight.W400)
    /** Longer explanations on desktop. */
    val bodyLg = TextStyle(fontFamily = ui, fontSize = 17.sp, lineHeight = 1.6471.em, fontWeight = FontWeight.W400)
    /** Interface text and explanations. */
    val body = TextStyle(fontFamily = ui, fontSize = 16.sp, lineHeight = 1.5.em, fontWeight = FontWeight.W400)
    /** Main buttons and field labels. */
    val label = TextStyle(fontFamily = ui, fontSize = 16.sp, lineHeight = 1.5.em, fontWeight = FontWeight.W600)
    /** Editions, captions and notes. Never inside a button, link or tab. */
    val small = TextStyle(fontFamily = ui, fontSize = 14.sp, lineHeight = 1.4286.em, fontWeight = FontWeight.W400)
    /** Tabs and the small actions under a passage. The smallest text in anything you tap. */
    val tab = TextStyle(fontFamily = ui, fontSize = 16.sp, lineHeight = 1.5.em, fontWeight = FontWeight.W400)
    /** The words of the books. The reader can scale it from 0.85 to 1.5. */
    val reading = TextStyle(fontFamily = read, fontSize = 18.sp, lineHeight = 1.5556.em, fontWeight = FontWeight.W400)
    /** Kardec's notes inside a passage. */
    val readingNote = TextStyle(fontFamily = read, fontSize = 16.sp, lineHeight = 1.5.em, fontWeight = FontWeight.W400)
    /** The chapter summary printed under a title. */
    val readingSummary = TextStyle(fontFamily = read, fontSize = 18.sp, lineHeight = 1.5556.em, fontWeight = FontWeight.W400, fontStyle = FontStyle.Italic)
    /** Code and token names. */
    val code = TextStyle(fontFamily = mono, fontSize = 14.sp, lineHeight = 1.4286.em, fontWeight = FontWeight.W400)
}
