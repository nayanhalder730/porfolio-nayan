/** Resume configuration. The verified PDF is served from `public/resume.pdf`. */
export const RESUME_CONFIG = {
  /** Public URL path to the resume PDF. */
  path: "/resume.pdf",
  /** Button label shown in the Hero section. */
  label: "Download Resume",
  /** Secondary link label. */
  viewLabel: "View Resume",
  /** Filename used when the visitor downloads the PDF. */
  fileName: "Nayan-Halder-Resume.pdf",
} as const;
