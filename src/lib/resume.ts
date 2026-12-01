/**
 * Resume configuration.
 *
 * To wire up a real resume, place a PDF file in the `public` folder and
 * update `resumePath` below (for example, "/resume.pdf" or "/docs/resume.pdf").
 * The file must be committed to the repository so it is served as a static asset.
 */

export const RESUME_CONFIG = {
  /** Public URL path to the resume PDF. Change this when the real file is added. */
  path: "/resume.pdf",
  /** Button label shown in the Hero section. */
  label: "Download Resume",
} as const;
