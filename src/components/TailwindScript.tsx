"use client";

import { useEffect } from "react";

export default function TailwindScript() {
  useEffect(() => {
    // Load Tailwind CDN
    const script = document.createElement("script");
    script.src = "https://cdn.tailwindcss.com?plugins=forms,container-queries";
    script.onload = () => {
      // @ts-ignore
      if (window.tailwind) {
        // @ts-ignore
        window.tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              colors: {
                "on-tertiary-fixed-variant": "#474747",
                "outline-variant": "#5a4136",
                "inverse-primary": "#a33e00",
                "surface-tint": "#ffb596",
                "tertiary-fixed-dim": "#c8c6c6",
                "surface-container-highest": "#333535",
                "on-primary": "#581e00",
                "tertiary-fixed": "#e4e2e1",
                background: "#121414",
                "surface-container-low": "#1a1c1c",
                "on-primary-fixed": "#360f00",
                "on-surface": "#e2e2e2",
                "on-error": "#690005",
                "surface-bright": "#37393a",
                "on-secondary-fixed-variant": "#474646",
                "inverse-surface": "#e2e2e2",
                tertiary: "#c8c6c5",
                "primary-container": "#ff6600",
                "surface-container-high": "#282a2b",
                "surface-variant": "#333535",
                surface: "#121414",
                error: "#ffb4ab",
                "on-tertiary-fixed": "#1b1c1c",
                "tertiary-container": "#989696",
                "on-primary-container": "#561d00",
                "on-error-container": "#ffdad6",
                primary: "#ffb596",
                "surface-dim": "#121414",
                "on-secondary-container": "#bab8b7",
                "on-background": "#e2e2e2",
                "error-container": "#93000a",
                "surface-container-lowest": "#0c0f0f",
                "inverse-on-surface": "#2f3131",
                "surface-container": "#1e2020",
                "on-primary-fixed-variant": "#7c2e00",
                "on-secondary-fixed": "#1c1b1b",
                "secondary-fixed": "#e5e2e1",
                "on-secondary": "#313030",
                "primary-fixed-dim": "#ffb596",
                "secondary-container": "#4a4949",
                "primary-fixed": "#ffdbcd",
                secondary: "#c8c6c5",
                "on-tertiary": "#303030",
                "on-tertiary-container": "#2f2f2f",
                "secondary-fixed-dim": "#c8c6c5",
                outline: "#aa8a7d",
                "on-surface-variant": "#e3bfb1",
              },
              borderRadius: {
                DEFAULT: "0.125rem",
                lg: "0.25rem",
                xl: "0.5rem",
                full: "0.75rem",
              },
              spacing: {
                "container-max": "1280px",
                unit: "4px",
                "margin-desktop": "64px",
                gutter: "24px",
                "margin-mobile": "20px",
              },
              fontFamily: {
                "body-md": ["Inter"],
                "display-lg": ["Montserrat"],
                "body-lg": ["Inter"],
                "headline-md": ["Montserrat"],
                "display-lg-mobile": ["Montserrat"],
                "label-caps": ["Inter"],
                button: ["Montserrat"],
              },
              fontSize: {
                "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "800" }],
                "headline-md": ["24px", { lineHeight: "32px", fontWeight: "700" }],
                "display-lg-mobile": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "800" }],
                "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
                "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
                "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.1em", fontWeight: "700" }],
                "button": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "700" }],
                "title-lg": ["20px", { lineHeight: "28px", fontWeight: "700" }],
                "title-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                "title-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
                "headline-sm": ["20px", { lineHeight: "28px", fontWeight: "700" }],
                "label-lg": ["14px", { lineHeight: "20px", fontWeight: "500" }],
                "label-md": ["12px", { lineHeight: "16px", fontWeight: "500" }],
                "label-sm": ["11px", { lineHeight: "16px", fontWeight: "500" }],
              },
              boxShadow: {
                "elevation-1": "0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)",
                "elevation-2": "0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)",
                "elevation-3": "0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px 0px rgba(0, 0, 0, 0.3)",
                "elevation-4": "0px 6px 10px 4px rgba(0, 0, 0, 0.15), 0px 2px 3px 0px rgba(0, 0, 0, 0.3)",
                "elevation-5": "0px 8px 12px 6px rgba(0, 0, 0, 0.15), 0px 4px 4px 0px rgba(0, 0, 0, 0.3)",
              },
            },
          },
        };
      }
    };
    document.head.appendChild(script);

    // Add custom styles
    const style = document.createElement("style");
    style.textContent = `.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; } .glass-panel { background: rgba(51, 51, 51, 0.4); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); } .glow-hover:hover { box-shadow: 0 0 16px 2px rgba(255, 102, 0, 0.3); } .hover-glow:hover { box-shadow: 0 0 8px rgba(255, 102, 0, 0.2); } .shadow-glow { box-shadow: 0 0 8px rgba(255, 102, 0, 0.2); } .btn-primary { background-color: #ff6600; color: #ffffff; border-radius: 4px; transition: all 200ms ease-in-out; } .btn-primary:hover { background-color: #e65c00; box-shadow: 0 0 8px 0 rgba(255, 102, 0, 0.2); } .pill-badge { background-color: rgba(255, 102, 0, 0.1); color: #ff6600; border-radius: 100px; }`;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(script);
      document.head.removeChild(style);
    };
  }, []);

  return null;
}
