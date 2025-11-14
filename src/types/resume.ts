import { z } from "zod";

/**
 * Resume schema definition using Zod for validation
 * This represents the canonical structure of parsed resume data
 */
export const ResumeSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.enum(["timeline", "card-grid", "list", "publications", "patents", "default"]),
  content: z.union([
    z.array(
      z.object({
        title: z.string().optional(),
        subtitle: z.string().optional(),
        description: z.string().optional(),
        date: z.string().optional(),
        items: z.array(z.string()).optional(),
        metadata: z.record(z.unknown()).optional(),
      })
    ),
    z.array(z.string()),
    z.string(),
  ]),
  metadata: z
    .object({
      icon: z.string().optional(),
      color: z.string().optional(),
      style: z.string().optional(),
    })
    .optional(),
});

export const ResumeSchema = z.object({
  version: z.string(),
  lastUpdated: z.string(),
  sections: z.array(ResumeSectionSchema),
  metadata: z
    .object({
      name: z.string().optional(),
      title: z.string().optional(),
      email: z.string().optional(),
      website: z.string().optional(),
    })
    .optional(),
});

export type ResumeSection = z.infer<typeof ResumeSectionSchema>;
export type Resume = z.infer<typeof ResumeSchema>;

export interface ParseWarning {
  section?: string;
  message: string;
  severity: "error" | "warning" | "info";
}

export interface ParseResult {
  resumeJson: Resume;
  parseWarnings: ParseWarning[];
}

