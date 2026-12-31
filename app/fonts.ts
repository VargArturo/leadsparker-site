import localFont from "next/font/local";

// Fontshare typefaces (ITF Free Font License, see ./fonts/ITF-Free-Font-License.txt).
// The licence allows self-hosting on the owner's site but not redistribution, so
// keep this repository private and have the site owner download their own copy.
export const display = localFont({ src: "./fonts/Zodiak-Variable.woff2", variable: "--font-display", weight: "100 900" });
export const body = localFont({ src: "./fonts/Switzer-Variable.woff2", variable: "--font-body", weight: "100 900" });
