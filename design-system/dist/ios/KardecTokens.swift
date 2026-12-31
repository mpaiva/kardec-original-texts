// Made by scripts/build.mjs from the files in tokens/. Change those, not this file.
import SwiftUI

public enum KardecMode: String, CaseIterable {
    case light
    case dark
    case paper
    case contrastLight
    case contrastDark
}

public enum KardecAccent: String, CaseIterable {
    case plum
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

    public static func colors(_ mode: KardecMode = .light, accent: KardecAccent = .plum) -> KardecColors {
        switch (mode, accent) {
        case (.light, .plum): return KardecColors([0xFFFFFFFF, 0xFFFBE6E3, 0xFFFFFFFF, 0xFFF3B9B5, 0xFF8C3B52, 0xFFF3B9B5, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF6A1F7A, 0xFF4F1360, 0xFFFFFFFF, 0xFF6A1F7A, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.light, .spirits): return KardecColors([0xFFFFFFFF, 0xFFFAE8EA, 0xFFFFFFFF, 0xFFEEBFC4, 0xFF7A1F33, 0xFFEEBFC4, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.light, .mediums): return KardecColors([0xFFFFFFFF, 0xFFE6EDFA, 0xFFFFFFFF, 0xFFB9CDF0, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.light, .gospel): return KardecColors([0xFFFFFFFF, 0xFFE3F2EC, 0xFFFFFFFF, 0xFFB3D9C9, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.light, .heaven): return KardecColors([0xFFFFFFFF, 0xFFF0EAFA, 0xFFFFFFFF, 0xFFD3C2EE, 0xFF4B2A72, 0xFFD3C2EE, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.light, .genesis): return KardecColors([0xFFFFFFFF, 0xFFFBEFDD, 0xFFFFFFFF, 0xFFF2D3A8, 0xFF8A4A14, 0xFFF2D3A8, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.light, .whatIs): return KardecColors([0xFFFFFFFF, 0xFFEFEEF3, 0xFFFFFFFF, 0xFFD6D3DE, 0xFF22202B, 0xFFD6D3DE, 0xFF2A1230, 0xFF6B5570, 0xFFFFFFFF, 0xFFE6D5DC, 0xFF2A1230, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF1D6B43, 0xFFE2F3E9, 0xFF7A4A00, 0xFFFDF0D5, 0xFFA3182F, 0xFFFDE7EA])
        case (.dark, .plum): return KardecColors([0xFF1B0F20, 0xFF2C1731, 0xFF2C1731, 0xFF5A2440, 0xFF2A1024, 0xFF5A2440, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFE9A3E0, 0xFFF4C4EE, 0xFF2A1230, 0xFFE9A3E0, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.dark, .spirits): return KardecColors([0xFF1B0F20, 0xFF2F1520, 0xFF2C1731, 0xFF5C1D2D, 0xFF2D0D16, 0xFF5C1D2D, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFF5A8B4, 0xFFFBCDD4, 0xFF2A1230, 0xFFF5A8B4, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.dark, .mediums): return KardecColors([0xFF1B0F20, 0xFF1A2540, 0xFF2C1731, 0xFF1F3560, 0xFF0E1A33, 0xFF1F3560, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFA9C4F5, 0xFFCFDEFA, 0xFF2A1230, 0xFFA9C4F5, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.dark, .gospel): return KardecColors([0xFF1B0F20, 0xFF162D27, 0xFF2C1731, 0xFF1B4A3D, 0xFF0B231C, 0xFF1B4A3D, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFF8FD3BB, 0xFFBBE6D7, 0xFF2A1230, 0xFF8FD3BB, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.dark, .heaven): return KardecColors([0xFF1B0F20, 0xFF281C3A, 0xFF2C1731, 0xFF3F2A5E, 0xFF1C1030, 0xFF3F2A5E, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFC9B0F0, 0xFFDFD0F7, 0xFF2A1230, 0xFFC9B0F0, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.dark, .genesis): return KardecColors([0xFF1B0F20, 0xFF2F2117, 0xFF2C1731, 0xFF553212, 0xFF29170A, 0xFF553212, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFEEBB85, 0xFFF6D8B6, 0xFF2A1230, 0xFFEEBB85, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.dark, .whatIs): return KardecColors([0xFF1B0F20, 0xFF26232D, 0xFF2C1731, 0xFF3A3648, 0xFF0F0E14, 0xFF3A3648, 0xFFF6E9EE, 0xFFC3AAC4, 0xFFFFFFFF, 0xFF4A3150, 0xFFF6E9EE, 0xFFCFCADF, 0xFFE4E1EE, 0xFF2A1230, 0xFFCFCADF, 0xFF8FD8AE, 0xFF17352A, 0xFFF0C274, 0xFF3A2A10, 0xFFFFA3AE, 0xFF4A1824])
        case (.paper, .plum): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFF3B9B5, 0xFF8C3B52, 0xFFF3B9B5, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF6A1F7A, 0xFF4F1360, 0xFFFFFFFF, 0xFF6A1F7A, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.paper, .spirits): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFEEBFC4, 0xFF7A1F33, 0xFFEEBFC4, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF7A1F33, 0xFF5B1324, 0xFFFFFFFF, 0xFF7A1F33, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.paper, .mediums): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFB9CDF0, 0xFF1F3F7A, 0xFFB9CDF0, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF1F3F7A, 0xFF142C59, 0xFFFFFFFF, 0xFF1F3F7A, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.paper, .gospel): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFB3D9C9, 0xFF1D5A4A, 0xFFB3D9C9, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF1D5A4A, 0xFF113F33, 0xFFFFFFFF, 0xFF1D5A4A, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.paper, .heaven): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFD3C2EE, 0xFF4B2A72, 0xFFD3C2EE, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF4B2A72, 0xFF351B54, 0xFFFFFFFF, 0xFF4B2A72, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.paper, .genesis): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFF2D3A8, 0xFF8A4A14, 0xFFF2D3A8, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF783C0C, 0xFF572A06, 0xFFFFFFFF, 0xFF783C0C, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.paper, .whatIs): return KardecColors([0xFFF8F1E3, 0xFFEFE4CF, 0xFFFDF9F0, 0xFFD6D3DE, 0xFF22202B, 0xFFD6D3DE, 0xFF33211F, 0xFF66524A, 0xFFFFFFFF, 0xFFDCCFB8, 0xFF33211F, 0xFF3A3648, 0xFF22202B, 0xFFFFFFFF, 0xFF3A3648, 0xFF1A5E3B, 0xFFDCEBD9, 0xFF6E4200, 0xFFF6E3BB, 0xFF97152B, 0xFFF9DCD9])
        case (.contrastLight, _): return KardecColors([0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFF2A1230, 0xFFFFE08A, 0xFF000000, 0xFF3A2540, 0xFFFFFFFF, 0xFF5C4A62, 0xFF000000, 0xFF4F1360, 0xFF2A1230, 0xFFFFFFFF, 0xFF4F1360, 0xFF0B4A2A, 0xFFFFFFFF, 0xFF563300, 0xFFFFFFFF, 0xFF7D0A1E, 0xFFFFFFFF])
        case (.contrastDark, _): return KardecColors([0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF000000, 0xFF5A2440, 0xFFFFFFFF, 0xFFE6D5E8, 0xFFFFFFFF, 0xFFB9A3BA, 0xFFFFFFFF, 0xFFFFC2F7, 0xFFFFE3FB, 0xFF1B0014, 0xFFFFC2F7, 0xFFA6F0C5, 0xFF000000, 0xFFFFD68A, 0xFF000000, 0xFFFFC0C8, 0xFF000000])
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
    public static let scrim = Color(argb: 0x991B0F20)
}

public enum KardecSpace {
    /// Between an icon and its word.
    public static let s1: CGFloat = 4
    /// Between controls in a row.
    public static let s2: CGFloat = 8
    /// Inside fields and rows.
    public static let s3: CGFloat = 12
    /// Inside notes and cards, and the page edge on phones.
    public static let s4: CGFloat = 16
    /// Between two short links.
    public static let s5: CGFloat = 20
    /// Between groups in a page.
    public static let s6: CGFloat = 24
    /// Page edge on wide screens.
    public static let s8: CGFloat = 32
    /// Between sections on phones.
    public static let s10: CGFloat = 40
    /// Between sections on wide screens.
    public static let s14: CGFloat = 56
    /// Under the last thing on a page.
    public static let s16: CGFloat = 64
}

public enum KardecRadius {
    /// Book corners and marked text.
    public static let sm: CGFloat = 2
    /// Buttons, fields and notes.
    public static let md: CGFloat = 4
    /// Dialogs and bottom sheets.
    public static let lg: CGFloat = 12
    /// Switches, filter chips and round buttons.
    public static let full: CGFloat = 999
}

public enum KardecSize {
    /// Smallest height and width of anything you tap.
    public static let target: CGFloat = 44
    /// Height of buttons and fields.
    public static let control: CGFloat = 44
    /// Height of the main question field.
    public static let controlLg: CGFloat = 52
    /// Space above and below the words in a list row.
    public static let row: CGFloat = 12
    /// Icons beside words.
    public static let icon: CGFloat = 20
    /// Icons in bars and round buttons.
    public static let iconLg: CGFloat = 24
    /// Widest column of book text.
    public static let measure: CGFloat = 740
    /// Widest page.
    public static let page: CGFloat = 1120
    /// Dividers.
    public static let border: CGFloat = 1
    /// Fields and outline buttons.
    public static let borderControl: CGFloat = 1.5
    /// Thickness of the focus ring.
    public static let focus: CGFloat = 3
}

/// Seconds. Skip movement when Reduce Motion is on.
public enum KardecDuration {
    /// Color changes on press and hover.
    public static let fast: Double = 0.12
    /// A book lifting, a switch moving.
    public static let base: Double = 0.2
    /// A sheet or dialog opening.
    public static let slow: Double = 0.32
}

/// Sizes grow with the text size the person set on the phone.
/// Add the font files from fonts/ to the app first.
public enum KardecType {
    /// The one big line on a home or book page.
    public static let display = Font.custom("Old Standard TT", size: 34, relativeTo: .largeTitle).weight(.bold)
    /// Page title.
    public static let title1 = Font.custom("Old Standard TT", size: 30, relativeTo: .title).weight(.bold)
    /// Section heading.
    public static let title2 = Font.custom("Old Standard TT", size: 24, relativeTo: .title2).weight(.bold)
    /// Small heading.
    public static let title3 = Font.custom("Old Standard TT", size: 21, relativeTo: .title3).weight(.bold)
    /// Topic names and chapter titles in lists.
    public static let topic = Font.custom("Old Standard TT", size: 19, relativeTo: .body).weight(.regular)
    /// The sentence under a page title.
    public static let lead = Font.custom("Figtree", size: 17, relativeTo: .body).weight(.regular)
    /// Interface text and explanations.
    public static let body = Font.custom("Figtree", size: 16, relativeTo: .body).weight(.regular)
    /// Main buttons and field labels.
    public static let label = Font.custom("Figtree", size: 16, relativeTo: .body).weight(.semibold)
    /// Editions, captions and notes. The smallest text allowed.
    public static let small = Font.custom("Figtree", size: 14, relativeTo: .footnote).weight(.regular)
    /// Labels in the phone tab bar and actions under a passage.
    public static let tab = Font.custom("Figtree", size: 14, relativeTo: .footnote).weight(.medium)
    /// The words of the books. The reader can scale it from 0.85 to 1.5.
    public static let reading = Font.custom("Literata", size: 18, relativeTo: .body).weight(.regular)
    /// Kardec's notes inside a passage.
    public static let readingNote = Font.custom("Literata", size: 16, relativeTo: .body).weight(.regular)
    /// The chapter summary printed under a title.
    public static let readingSummary = Font.custom("Literata", size: 18, relativeTo: .body).weight(.regular).italic()
}

extension Color {
    init(argb v: UInt32) {
        self.init(.sRGB, red: Double((v >> 16) & 0xFF) / 255, green: Double((v >> 8) & 0xFF) / 255, blue: Double(v & 0xFF) / 255, opacity: Double((v >> 24) & 0xFF) / 255)
    }
}
