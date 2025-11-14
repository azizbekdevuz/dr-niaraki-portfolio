import mammoth from "mammoth";
import { JSDOM } from "jsdom";
import { Resume, ResumeSection, ParseWarning, ParseResult } from "@/types/resume";
import slugify from "slugify";

/**
 * DOCX to Resume JSON parser
 * Converts Word documents to structured resume data
 * 
 * Expected document structure:
 * - Blue headings (style: heading 1) = Section titles
 * - Black bold text = Subheadings
 * - Regular text = Content
 * - Inline hints: [style=timeline], [style=card-grid], etc.
 * 
 * Reference:
 * - mammoth: https://github.com/mwilliamson/mammoth.js
 * - jsdom: https://github.com/jsdom/jsdom
 */

interface ParsedElement {
  type: "heading" | "paragraph" | "list";
  text: string;
  level?: number;
  style?: string;
  items?: string[];
}

/**
 * Extract style hints from text (e.g., "[style=timeline]")
 */
function extractStyleHint(text: string): { text: string; style?: string } {
  const styleMatch = text.match(/\[style=(\w+)\]/i);
  if (styleMatch) {
    return {
      text: text.replace(/\[style=\w+\]/gi, "").trim(),
      style: styleMatch[1].toLowerCase(),
    };
  }
  return { text };
}

/**
 * Determine section type from title and content
 */
function determineSectionType(
  title: string,
  styleHint?: string,
  content?: ParsedElement[]
): ResumeSection["type"] {
  // Check for inline style hint
  if (styleHint) {
    const validTypes: ResumeSection["type"][] = [
      "timeline",
      "card-grid",
      "list",
      "publications",
      "default",
    ];
    if (validTypes.includes(styleHint as ResumeSection["type"])) {
      return styleHint as ResumeSection["type"];
    }
  }

  // Auto-detect based on title keywords
  const titleLower = title.toLowerCase();
  if (titleLower.includes("publication") || titleLower.includes("paper")) {
    return "publications";
  }
  if (titleLower.includes("patent") || titleLower.includes("intellectual property")) {
    return "patents";
  }
  if (
    titleLower.includes("education") ||
    titleLower.includes("experience") ||
    titleLower.includes("work")
  ) {
    return "timeline";
  }
  if (
    titleLower.includes("skill") ||
    titleLower.includes("award") ||
    titleLower.includes("honor")
  ) {
    return "list";
  }
  if (titleLower.includes("project") || titleLower.includes("research")) {
    return "card-grid";
  }

  return "default";
}

/**
 * Parse HTML content into structured elements
 */
function parseHtmlContent(html: string): ParsedElement[] {
  const dom = new JSDOM(html);
  const document = dom.window.document;
  const elements: ParsedElement[] = [];

  // Process all elements
  const allElements = document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, ul, ol");

  for (const element of allElements) {
    const tagName = element.tagName.toLowerCase();

    if (tagName.startsWith("h")) {
      // Heading
      const level = parseInt(tagName.substring(1));
      const text = element.textContent?.trim() || "";
      if (text) {
        elements.push({
          type: "heading",
          text,
          level,
          style: element.getAttribute("style") || undefined,
        });
      }
    } else if (tagName === "p") {
      // Paragraph
      const text = element.textContent?.trim() || "";
      if (text) {
        elements.push({
          type: "paragraph",
          text,
          style: element.getAttribute("style") || undefined,
        });
      }
    } else if (tagName === "ul" || tagName === "ol") {
      // List
      const items: string[] = [];
      const listItems = element.querySelectorAll("li");
      for (const li of listItems) {
        const text = li.textContent?.trim() || "";
        if (text) {
          items.push(text);
        }
      }
      if (items.length > 0) {
        elements.push({
          type: "list",
          text: "",
          items,
        });
      }
    }
  }

  return elements;
}

/**
 * Group elements into sections based on headings
 */
function groupIntoSections(elements: ParsedElement[]): ResumeSection[] {
  const sections: ResumeSection[] = [];
  let currentSection: {
    title: string;
    styleHint?: string;
    elements: ParsedElement[];
  } | null = null;

  for (const element of elements) {
    if (element.type === "heading" && element.level === 1) {
      // New section
      if (currentSection) {
        // Save previous section
        const { text, style } = extractStyleHint(currentSection.title);
        const sectionType = determineSectionType(
          text,
          style || currentSection.styleHint,
          currentSection.elements
        );
        sections.push(createSection(text, sectionType, currentSection.elements));
      }

      // Start new section
      const { text, style } = extractStyleHint(element.text);
      currentSection = {
        title: text,
        styleHint: style,
        elements: [],
      };
    } else if (currentSection) {
      currentSection.elements.push(element);
    }
  }

  // Add last section
  if (currentSection) {
    const { text, style } = extractStyleHint(currentSection.title);
    const sectionType = determineSectionType(
      text,
      style || currentSection.styleHint,
      currentSection.elements
    );
    sections.push(createSection(text, sectionType, currentSection.elements));
  }

  return sections;
}

/**
 * Create a resume section from parsed elements
 */
function createSection(
  title: string,
  type: ResumeSection["type"],
  elements: ParsedElement[]
): ResumeSection {
  const sectionId = slugify(title, { lower: true, strict: true });

  // Process content based on section type
  let content: ResumeSection["content"];

  if (type === "timeline") {
    // Timeline: each item has title, subtitle, date, description
    content = elements
      .filter((el) => el.type === "paragraph" || el.type === "list")
      .map((el) => {
        if (el.type === "list" && el.items) {
          // List items become timeline entries
          return el.items.map((item) => {
            // Try to parse date and description from item
            const dateMatch = item.match(/(\d{4}(?:-\d{2})?)/);
            const date = dateMatch ? dateMatch[1] : undefined;
            const description = item.replace(/\d{4}(?:-\d{2})?/, "").trim();

            return {
              title: description.split(":")[0] || description,
              description: description.includes(":") ? description.split(":")[1].trim() : undefined,
              date,
            };
          });
        }
        return {
          description: el.text,
        };
      })
      .flat();
  } else if (type === "list") {
    // List: simple array of strings
    content = elements
      .filter((el) => el.type === "list" && el.items)
      .flatMap((el) => el.items || [])
      .filter((item) => item.length > 0);
  } else if (type === "publications") {
    // Publications: structured entries
    content = elements
      .filter((el) => el.type === "paragraph")
      .map((el) => ({
        title: el.text,
        description: el.text,
      }));
  } else if (type === "card-grid") {
    // Card grid: items with title and description
    content = elements
      .filter((el) => el.type === "paragraph" || el.type === "list")
      .map((el) => {
        if (el.type === "list" && el.items) {
          return el.items.map((item) => ({
            title: item.split(":")[0] || item,
            description: item.includes(":") ? item.split(":")[1].trim() : undefined,
          }));
        }
        return {
          title: el.text.split(":")[0] || el.text,
          description: el.text.includes(":") ? el.text.split(":")[1].trim() : undefined,
        };
      })
      .flat();
  } else {
    // Default: simple paragraphs
    content = elements
      .filter((el) => el.type === "paragraph")
      .map((el) => el.text);
  }

  return {
    id: sectionId,
    title,
    type,
    content: content.length > 0 ? content : [""],
    metadata: {
      icon: getIconForSection(title),
      color: getColorForSection(title),
    },
  };
}

/**
 * Get icon name for section based on title
 */
function getIconForSection(title: string): string {
  const titleLower = title.toLowerCase();
  if (titleLower.includes("education")) return "graduation-cap";
  if (titleLower.includes("experience") || titleLower.includes("work")) return "briefcase";
  if (titleLower.includes("publication")) return "book";
  if (titleLower.includes("teaching")) return "chalkboard";
  if (titleLower.includes("research")) return "flask";
  if (titleLower.includes("award")) return "award";
  if (titleLower.includes("skill")) return "code";
  return "file-text";
}

/**
 * Get color for section based on title
 */
function getColorForSection(title: string): string {
  const titleLower = title.toLowerCase();
  if (titleLower.includes("education")) return "blue";
  if (titleLower.includes("experience") || titleLower.includes("work")) return "green";
  if (titleLower.includes("publication")) return "purple";
  if (titleLower.includes("teaching")) return "orange";
  if (titleLower.includes("research")) return "red";
  return "gray";
}

/**
 * Main parser function: Convert DOCX buffer to Resume JSON
 */
export async function parseDocxToResume(
  buffer: Buffer
): Promise<ParseResult> {
  const warnings: ParseWarning[] = [];

  try {
    // Convert DOCX to HTML using mammoth
    // Configure mammoth to ignore unrecognized styles (these are harmless)
    const result = await mammoth.convertToHtml(
      { buffer },
      {
        styleMap: [
          // Map common unrecognized styles to ignore them
          "p[style-name='whitespace-pre-wrap'] => p",
          "p[style-name='whitespace-normal'] => p",
          "r[style-name='Emphasis'] => r",
        ],
      }
    );
    const html = result.value;

    // Log mammoth messages as warnings, but filter out harmless style warnings
    result.messages.forEach((msg) => {
      // Filter out "Unrecognised" style warnings as they're harmless
      // These occur when Word documents have custom styles that mammoth doesn't recognize
      const isStyleWarning = /Unrecognised (paragraph|run) style/i.test(msg.message);
      
      if (!isStyleWarning) {
        warnings.push({
          message: msg.message,
          severity: msg.type === "error" ? "error" : "warning",
        });
      }
    });

    // Parse HTML into structured elements
    const elements = parseHtmlContent(html);

    if (elements.length === 0) {
      warnings.push({
        message: "No content found in document",
        severity: "error",
      });
      throw new Error("No content found in document");
    }

    // Group into sections
    const sections = groupIntoSections(elements);

    if (sections.length === 0) {
      warnings.push({
        message: "No sections found. Ensure document has blue heading 1 styles for section titles.",
        severity: "error",
      });
      throw new Error("No sections found");
    }

    // Create resume object
    const resume: Resume = {
      version: "1.0.0",
      lastUpdated: new Date().toISOString(),
      sections,
    };

    // Validate with schema
    try {
      const { ResumeSchema } = await import("@/types/resume");
      ResumeSchema.parse(resume);
    } catch (validationError) {
      warnings.push({
        message: `Schema validation failed: ${validationError}`,
        severity: "error",
      });
    }

    return {
      resumeJson: resume,
      parseWarnings: warnings,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown parsing error";
    warnings.push({
      message: `Parsing failed: ${errorMessage}`,
      severity: "error",
    });

    throw new Error(`Failed to parse DOCX: ${errorMessage}`);
  }
}

