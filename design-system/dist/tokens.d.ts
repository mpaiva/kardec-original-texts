// Made by scripts/build.mjs from the files in tokens/. Change those, not this file.
export type Mode = "light" | "dark" | "paper" | "contrast-light" | "contrast-dark";
export type Accent = "plum" | "spirits" | "mediums" | "gospel" | "heaven" | "genesis" | "what-is";
export type ColorName = "surface" | "surface-soft" | "surface-raised" | "band" | "shelf" | "highlight" | "ink" | "ink-soft" | "on-shelf" | "line" | "line-control" | "accent" | "accent-hover" | "on-accent" | "focus" | "success" | "success-soft" | "warning" | "warning-soft" | "danger" | "danger-soft";
export type FixedColorName = "cloth-spirits" | "cloth-mediums" | "cloth-gospel" | "cloth-heaven" | "cloth-genesis" | "cloth-what-is" | "gilt" | "scrim";
export type TypeStyle = { family: string; size: number; sizeWide?: number; lineHeight: number; weight: number; italic: boolean };
export declare const themes: Record<Mode, Record<Accent, Record<ColorName, string>>>;
export declare const fixed: Record<FixedColorName, string>;
export declare const space: Record<"1" | "2" | "3" | "4" | "5" | "6" | "8" | "10" | "14" | "16", number>;
export declare const radius: Record<"sm" | "md" | "lg" | "full", number>;
export declare const size: Record<"target" | "control" | "control-lg" | "row" | "icon" | "icon-lg" | "measure" | "page" | "border" | "border-control" | "focus", number>;
export declare const compact: Record<"control" | "control-lg" | "row", number>;
export declare const duration: Record<"fast" | "base" | "slow", number>;
export declare const layer: Record<"bar" | "sheet" | "toast", number>;
export declare const breakpoint: Record<"md" | "lg", number>;
export declare const ease: Record<"standard", number[]>;
export declare const type: Record<"display" | "title-1" | "title-2" | "title-3" | "topic" | "lead" | "body" | "label" | "small" | "tab" | "reading" | "reading-note" | "reading-summary", TypeStyle>;
export declare function theme(mode?: Mode, accent?: Accent): Record<ColorName, string>;
