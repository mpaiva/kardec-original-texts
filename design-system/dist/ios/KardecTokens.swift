// Made by scripts/build.mjs from the files in tokens/. Change those, not this file.
import SwiftUI

public enum KardecMode: String, CaseIterable {
    case light
    case dark
    case paper
    case contrastLight
    case contrastDark

    /// The mode to use for the settings of the device: read colorScheme and colorSchemeContrast from the environment.
    public static func matching(_ scheme: ColorScheme, contrast: ColorSchemeContrast = .standard) -> KardecMode {
        if contrast == .increased { return scheme == .dark ? .contrastDark : .contrastLight }
        return scheme == .dark ? .dark : .light
    }
}

public enum KardecAccent: String, CaseIterable {
    case blue
    case spirits
    case mediums
    case gospel
    case heaven
    case genesis
    case whatIs
}

public struct KardecColors {
    /// Page background. Text on it: ink, ink-soft, accent, success, warning, danger.
    public let surface: Color
    /// Quiet areas on the page: notes, explanations, the opened passage. Text on it: ink, ink-soft, accent.
    public let surfaceSoft: Color
    /// Sheets, dialogs, menus and toasts that sit above the page. Text on it: ink, ink-soft, accent.
    public let surfaceRaised: Color
    /// The colored band behind the top bar and the opening of the home page. Text on it: ink, accent.
    public let band: Color
    /// The shelf board under the books, and the footer. Text on it: on-shelf.
    public let shelf: Color
    /// Behind the words a search found. Text on it: ink.
    public let highlight: Color
    /// Main text and headings, on surface, surface-soft, surface-raised, band and highlight.
    public let ink: Color
    /// Second-level text: notes, editions, captions and placeholders. On surface, surface-soft and surface-raised, not on band.
    public let inkSoft: Color
    /// Text and links on shelf.
    public let onShelf: Color
    /// Thin divider between rows. Decoration only: never the only sign that something is a control.
    public let line: Color
    /// Border of fields and outline buttons. At least 3:1 on surface, surface-soft and band.
    public let lineControl: Color
    /// Links, the main button and the selected state. On surface, surface-soft, surface-raised and band.
    public let accent: Color
    /// The main button while the pointer is over it or it is pressed.
    public let accentHover: Color
    /// Text and icons on accent and accent-hover.
    public let onAccent: Color
    /// The focus ring. At least 3:1 on surface, surface-soft, surface-raised and band.
    public let focus: Color
    /// Checked and confirmed: a quote that matches the book. Always with an icon and words. On surface, surface-soft and success-soft.
    public let success: Color
    /// Background of a success message. Text on it: ink, success.
    public let successSoft: Color
    /// Needs care: an AI translation nobody has checked. Always with an icon and words. On surface, surface-soft and warning-soft.
    public let warning: Color
    /// Background of a warning message. Text on it: ink, warning.
    public let warningSoft: Color
    /// Something failed or will be removed. Always with an icon and words. On surface, surface-soft and danger-soft.
    public let danger: Color
    /// Background of an error message. Text on it: ink, danger.
    public let dangerSoft: Color

    init(_ v: [UInt32]) {
        surface = Color(argb: v[0])
        surfaceSoft = Color(argb: v[1])
        surfaceRaised = Color(argb: v[2])
        band = Color(argb: v[3])
        shelf = Color(argb: v[4])
        highlight = Color(argb: v[5])
        ink = Color(argb: v[6])
        inkSoft = Color(argb: v[7])
        onShelf = Color(argb: v[8])
        line = Color(argb: v[9])
        lineControl = Color(argb: v[10])
        accent = Color(argb: v[11])
        accentHover = Color(argb: v[12])
        onAccent = Color(argb: v[13])
        focus = Color(argb: v[14])
        success = Color(argb: v[15])
        successSoft = Color(argb: v[16])
        warning = Color(argb: v[17])
        warningSoft = Color(argb: v[18])
        danger = Color(argb: v[19])
        dangerSoft = Color(argb: v[20])
    }

    public static func colors(_ mode: KardecMode = .light, accent: KardecAccent = .blue) -> KardecColors {
        switch (mode, accent) {
        case (.light, .blue): return KardecColors([0xFFFFFFFF, 0xFFEAF1F9, 0xFFFFFFFF, 0xFFEAF1F9, 0xFF0C3F78, 0xFFC6DAF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF1565C0, 0xFF11529C, 0xFFFFFFFF, 0xFF1565C0, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.light, .spirits): return KardecColors([0xFFFFFFFF, 0xFFFAE8EA, 0xFFFFFFFF, 0xFFFAE8EA, 0xFF7A1F33, 0xFFEEBFC4, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.light, .mediums): return KardecColors([0xFFFFFFFF, 0xFFE6EDFA, 0xFFFFFFFF, 0xFFE6EDFA, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.light, .gospel): return KardecColors([0xFFFFFFFF, 0xFFE3F2EC, 0xFFFFFFFF, 0xFFE3F2EC, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.light, .heaven): return KardecColors([0xFFFFFFFF, 0xFFF0EAFA, 0xFFFFFFFF, 0xFFF0EAFA, 0xFF4B2A72, 0xFFD3C2EE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.light, .genesis): return KardecColors([0xFFFFFFFF, 0xFFFBEFDD, 0xFFFFFFFF, 0xFFFBEFDD, 0xFF8A4A14, 0xFFF2D3A8, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.light, .whatIs): return KardecColors([0xFFFFFFFF, 0xFFEFEEF3, 0xFFFFFFFF, 0xFFEFEEF3, 0xFF22202B, 0xFFD6D3DE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFD5D9D9, 0xFF878784, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.dark, .blue): return KardecColors([0xFF0F1111, 0xFF22262B, 0xFF22262B, 0xFF082C54, 0xFF0C3F78, 0xFF0C3F78, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFA3C2E6, 0xFFC6DAF0, 0xFF0F1111, 0xFFA3C2E6, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.dark, .spirits): return KardecColors([0xFF0F1111, 0xFF2F1520, 0xFF22262B, 0xFF5C1D2D, 0xFF2D0D16, 0xFF5C1D2D, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFF5A8B4, 0xFFFBCDD4, 0xFF0F1111, 0xFFF5A8B4, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.dark, .mediums): return KardecColors([0xFF0F1111, 0xFF1A2540, 0xFF22262B, 0xFF1F3560, 0xFF0E1A33, 0xFF1F3560, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFA9C4F5, 0xFFCFDEFA, 0xFF0F1111, 0xFFA9C4F5, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.dark, .gospel): return KardecColors([0xFF0F1111, 0xFF162D27, 0xFF22262B, 0xFF1B4A3D, 0xFF0B231C, 0xFF1B4A3D, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFF8FD3BB, 0xFFBBE6D7, 0xFF0F1111, 0xFF8FD3BB, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.dark, .heaven): return KardecColors([0xFF0F1111, 0xFF281C3A, 0xFF22262B, 0xFF3F2A5E, 0xFF1C1030, 0xFF3F2A5E, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFC9B0F0, 0xFFDFD0F7, 0xFF0F1111, 0xFFC9B0F0, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.dark, .genesis): return KardecColors([0xFF0F1111, 0xFF2F2117, 0xFF22262B, 0xFF553212, 0xFF29170A, 0xFF553212, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFEEBB85, 0xFFF6D8B6, 0xFF0F1111, 0xFFEEBB85, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.dark, .whatIs): return KardecColors([0xFF0F1111, 0xFF26232D, 0xFF22262B, 0xFF3A3648, 0xFF0F0E14, 0xFF3A3648, 0xFFFBF8F3, 0xFFD3CFC6, 0xFFFFFFFF, 0xFF3A3F47, 0xFF8A8D90, 0xFFCFCADF, 0xFFE4E1EE, 0xFF0F1111, 0xFFCFCADF, 0xFFA6D1B7, 0xFF0A391D, 0xFFE9C99B, 0xFF583200, 0xFFE1AAA6, 0xFF520F0C])
        case (.paper, .blue): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFF4F1EA, 0xFF0C3F78, 0xFFC6DAF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF1565C0, 0xFF11529C, 0xFFFFFFFF, 0xFF1565C0, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.paper, .spirits): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFFAE8EA, 0xFF7A1F33, 0xFFEEBFC4, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.paper, .mediums): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFE6EDFA, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.paper, .gospel): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFE3F2EC, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.paper, .heaven): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFF0EAFA, 0xFF4B2A72, 0xFFD3C2EE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.paper, .genesis): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFFBEFDD, 0xFF8A4A14, 0xFFF2D3A8, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.paper, .whatIs): return KardecColors([0xFFFBF8F3, 0xFFF4F1EA, 0xFFFFFFFF, 0xFFEFEEF3, 0xFF22202B, 0xFFD6D3DE, 0xFF0F1111, 0xFF3A3F47, 0xFFFFFFFF, 0xFFE6E2D9, 0xFF878784, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF10542B, 0xFFEAF4EE, 0xFF583200, 0xFFFAF3E8, 0xFF931E18, 0xFFF8EBEB])
        case (.contrastLight, _): return KardecColors([0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFF082C54, 0xFFFFE97A, 0xFF000000, 0xFF22262B, 0xFFFFFFFF, 0xFF5F6368, 0xFF000000, 0xFF0C3F78, 0xFF082C54, 0xFFFFFFFF, 0xFF0C3F78, 0xFF10542B, 0xFFFFFFFF, 0xFF583200, 0xFFFFFFFF, 0xFF721612, 0xFFFFFFFF])
        case (.contrastDark, _): return KardecColors([0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF0C3F78, 0xFFFFFFFF, 0xFFE6E2D9, 0xFFFFFFFF, 0xFFAEAAA2, 0xFFFFFFFF, 0xFFC6DAF0, 0xFFEAF1F9, 0xFF000000, 0xFFC6DAF0, 0xFFC8E3D3, 0xFF000000, 0xFFF1DEC1, 0xFF000000, 0xFFEDCAC8, 0xFF000000])
        }
    }
}

/// The same in every mode.
public enum KardecFixed {
    /// Cloth cover of The Spirits' Book. Text on it: gilt. The same in every mode.
    public static let clothSpirits = Color(argb: 0xFF7A1F33)
    /// Cloth cover of The Mediums' Book. Text on it: gilt. The same in every mode.
    public static let clothMediums = Color(argb: 0xFF1F3F7A)
    /// Cloth cover of The Gospel According to Spiritism. Text on it: gilt. The same in every mode.
    public static let clothGospel = Color(argb: 0xFF1D5A4A)
    /// Cloth cover of Heaven and Hell. Text on it: gilt. The same in every mode.
    public static let clothHeaven = Color(argb: 0xFF4B2A72)
    /// Cloth cover of Genesis. Text on it: gilt. The same in every mode.
    public static let clothGenesis = Color(argb: 0xFF8A4A14)
    /// Cloth cover of What Is Spiritism. Text on it: gilt. The same in every mode.
    public static let clothWhatIs = Color(argb: 0xFF22202B)
    /// Lettering and frame on every cloth cover. Never on the page.
    public static let gilt = Color(argb: 0xFFF7DFA6)
    /// Behind a dialog or bottom sheet.
    public static let scrim = Color(argb: 0x8C000000)
}

public enum KardecSpace {
    /// Between an icon and its word.
    public static let s2xs: CGFloat = 4
    /// Between controls in a row.
    public static let xs: CGFloat = 8
    /// Inside fields and rows.
    public static let sm: CGFloat = 12
    /// Inside notes and cards, and the page edge on phones.
    public static let md: CGFloat = 16
    /// Between groups in a page, and the sides of a button.
    public static let lg: CGFloat = 24
    /// Between larger groups.
    public static let xl: CGFloat = 32
    /// Between sections.
    public static let s2xl: CGFloat = 48
    /// Under the last thing on a page.
    public static let s3xl: CGFloat = 64
    /// Around the opening of a wide page.
    public static let s4xl: CGFloat = 96
}

public enum KardecRhythm {
    /// Between paragraphs.
    public static let paragraph: CGFloat = 16
    /// Between a label and its field.
    public static let label: CGFloat = 8
    /// Between blocks inside a section.
    public static let block: CGFloat = 24
    /// Above a subheading. Always larger than the gap below.
    public static let headingAbove: CGFloat = 32
    /// Between a heading and what it introduces.
    public static let headingBelow: CGFloat = 12
    /// Between sections of a page.
    public static let section: CGFloat = 48
    /// Under the last section of a page.
    public static let page: CGFloat = 64
}

public enum KardecLayout {
    /// Page edge, on a compact screen.
    public static let gutterCompact: CGFloat = 16
    /// Page edge, on a medium screen.
    public static let gutterMedium: CGFloat = 24
    /// Page edge, on a expanded screen.
    public static let gutterExpanded: CGFloat = 40
    /// Page edge, on a wide screen.
    public static let gutterWide: CGFloat = 56
    /// Between sections, on a compact screen.
    public static let sectionCompact: CGFloat = 48
    /// Between sections, on a medium screen.
    public static let sectionMedium: CGFloat = 56
    /// Between sections, on a expanded screen.
    public static let sectionExpanded: CGFloat = 64
    /// Between sections, on a wide screen.
    public static let sectionWide: CGFloat = 80
    /// Between blocks in a section, on a compact screen.
    public static let blockCompact: CGFloat = 24
    /// Between blocks in a section, on a medium screen.
    public static let blockMedium: CGFloat = 28
    /// Between blocks in a section, on a expanded screen.
    public static let blockExpanded: CGFloat = 32
    /// Between blocks in a section, on a wide screen.
    public static let blockWide: CGFloat = 40
    /// Between the lines of a card or form, on a compact screen.
    public static let stackCompact: CGFloat = 12
    /// Between the lines of a card or form, on a medium screen.
    public static let stackMedium: CGFloat = 12
    /// Between the lines of a card or form, on a expanded screen.
    public static let stackExpanded: CGFloat = 16
    /// Between the lines of a card or form, on a wide screen.
    public static let stackWide: CGFloat = 16
    /// Between paragraphs, on a compact screen.
    public static let paragraphCompact: CGFloat = 16
    /// Between paragraphs, on a medium screen.
    public static let paragraphMedium: CGFloat = 16
    /// Between paragraphs, on a expanded screen.
    public static let paragraphExpanded: CGFloat = 28
    /// Between paragraphs, on a wide screen.
    public static let paragraphWide: CGFloat = 28
    /// Above a section heading, on a compact screen.
    public static let headingAboveCompact: CGFloat = 32
    /// Above a section heading, on a medium screen.
    public static let headingAboveMedium: CGFloat = 40
    /// Above a section heading, on a expanded screen.
    public static let headingAboveExpanded: CGFloat = 48
    /// Above a section heading, on a wide screen.
    public static let headingAboveWide: CGFloat = 56
    /// Under a section heading, on a compact screen.
    public static let headingBelowCompact: CGFloat = 12
    /// Under a section heading, on a medium screen.
    public static let headingBelowMedium: CGFloat = 12
    /// Under a section heading, on a expanded screen.
    public static let headingBelowExpanded: CGFloat = 16
    /// Under a section heading, on a wide screen.
    public static let headingBelowWide: CGFloat = 16
    /// Under the last section, on a compact screen.
    public static let pageCompact: CGFloat = 64
    /// Under the last section, on a medium screen.
    public static let pageMedium: CGFloat = 72
    /// Under the last section, on a expanded screen.
    public static let pageExpanded: CGFloat = 88
    /// Under the last section, on a wide screen.
    public static let pageWide: CGFloat = 104
    /// Widest line of text, on a compact screen.
    public static let measureCompact: CGFloat = 560
    /// Widest line of text, on a medium screen.
    public static let measureMedium: CGFloat = 600
    /// Widest line of text, on a expanded screen.
    public static let measureExpanded: CGFloat = 640
    /// Widest line of text, on a wide screen.
    public static let measureWide: CGFloat = 680
    /// Widest content, on a expanded screen.
    public static let contentMaxExpanded: CGFloat = 1120
    /// Widest content, on a wide screen.
    public static let contentMaxWide: CGFloat = 1280
}

public enum KardecRadius {
    /// Book corners and marked text.
    public static let xs: CGFloat = 4
    /// A small part inside a container.
    public static let sm: CGFloat = 8
    /// Fields, choices and rows.
    public static let control: CGFloat = 8
    /// Notes, messages, dialogs and sheets.
    public static let container: CGFloat = 8
    /// Large pictures. Not for containers.
    public static let lg: CGFloat = 16
    /// Large pictures. Not for containers.
    public static let xl: CGFloat = 20
    /// The frame around a whole app. Nothing inside it.
    public static let shell: CGFloat = 28
    /// Buttons, chips, switches and badges.
    public static let pill: CGFloat = 999
}

public enum KardecSize {
    /// Smallest height and width of anything you tap.
    public static let target: CGFloat = 44
    /// Height of buttons and fields.
    public static let control: CGFloat = 44
    /// Smallest control, for a mouse only.
    public static let controlXs: CGFloat = 32
    /// Small control, for a mouse only.
    public static let controlSm: CGFloat = 40
    /// Height of the main question field.
    public static let controlLg: CGFloat = 48
    /// Largest control, and the tab bar.
    public static let controlXl: CGFloat = 56
    /// Smallest height of a list or table row.
    public static let rowMin: CGFloat = 44
    /// Space above and below the words in a list row. For Kardec.
    public static let row: CGFloat = 12
    /// Icons beside words. For Kardec.
    public static let icon: CGFloat = 20
    /// Icons in bars and round buttons. For Kardec.
    public static let iconLg: CGFloat = 24
    /// Widest column of book text.
    public static let measure: CGFloat = 680
    /// Widest line of 16 px interface text.
    public static let measureSm: CGFloat = 560
    /// Bottom sheets and dialogs.
    public static let containerSm: CGFloat = 480
    /// Forms and the question field.
    public static let containerMd: CGFloat = 720
    /// Tables.
    public static let containerLg: CGFloat = 960
    /// Widest content of a desktop tool.
    public static let containerXl: CGFloat = 1200
    /// Widest page.
    public static let page: CGFloat = 1120
    /// Dividers. For Kardec.
    public static let border: CGFloat = 1
    /// Fields and outline buttons.
    public static let borderControl: CGFloat = 1
    /// Thickness of the focus ring. For Kardec.
    public static let focus: CGFloat = 3
}

/// Seconds. Skip movement when Reduce Motion is on.
public enum KardecDuration {
    /// No movement.
    public static let instant: Double = 0
    /// Color changes on press and hover.
    public static let fast: Double = 0.15
    /// Switches and small parts that move.
    public static let base: Double = 0.25
    /// Sheets and dialogs coming in.
    public static let slow: Double = 0.35
    /// A card or cover that turns or slides away.
    public static let deck: Double = 0.45
    /// One large movement, rarely.
    public static let slower: Double = 0.6
}

/// Sizes grow with the text size the person set on the phone.
/// Add the font files from fonts/ to the app first.
public enum KardecType {
    /// The one big line on a home or book page.
    public static let display = Font.custom("Bricolage Grotesque", size: 40, relativeTo: .largeTitle).weight(.heavy)
    /// Page title.
    public static let title1 = Font.custom("Bricolage Grotesque", size: 32, relativeTo: .title).weight(.heavy)
    /// Section heading.
    public static let title2 = Font.custom("Bricolage Grotesque", size: 24, relativeTo: .title2).weight(.heavy)
    /// Small heading.
    public static let title3 = Font.custom("Bricolage Grotesque", size: 20, relativeTo: .title3).weight(.heavy)
    /// Topic names and chapter titles in lists.
    public static let topic = Font.custom("Public Sans", size: 18, relativeTo: .body).weight(.medium)
    /// The sentence under a page title.
    public static let lead = Font.custom("Public Sans", size: 18, relativeTo: .body).weight(.regular)
    /// Longer explanations on desktop.
    public static let bodyLg = Font.custom("Public Sans", size: 17, relativeTo: .body).weight(.regular)
    /// Interface text and explanations.
    public static let body = Font.custom("Public Sans", size: 16, relativeTo: .body).weight(.regular)
    /// Main buttons and field labels.
    public static let label = Font.custom("Public Sans", size: 16, relativeTo: .body).weight(.semibold)
    /// Editions, captions and notes. Never inside a button, link or tab.
    public static let small = Font.custom("Public Sans", size: 14, relativeTo: .footnote).weight(.regular)
    /// Tabs and the small actions under a passage. The smallest text in anything you tap.
    public static let tab = Font.custom("Public Sans", size: 16, relativeTo: .footnote).weight(.regular)
    /// The words of the books. The reader can scale it from 0.85 to 1.5.
    public static let reading = Font.custom("Literata", size: 18, relativeTo: .body).weight(.regular)
    /// Kardec's notes inside a passage.
    public static let readingNote = Font.custom("Literata", size: 16, relativeTo: .body).weight(.regular)
    /// The chapter summary printed under a title.
    public static let readingSummary = Font.custom("Literata", size: 18, relativeTo: .body).weight(.regular).italic()
    /// Code and token names.
    public static let code = Font.custom("JetBrains Mono", size: 14, relativeTo: .body).weight(.regular)
}

extension Color {
    init(argb v: UInt32) {
        self.init(.sRGB, red: Double((v >> 16) & 0xFF) / 255, green: Double((v >> 8) & 0xFF) / 255, blue: Double(v & 0xFF) / 255, opacity: Double((v >> 24) & 0xFF) / 255)
    }
}
