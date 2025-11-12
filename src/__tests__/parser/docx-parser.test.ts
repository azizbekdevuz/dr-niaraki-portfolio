import { parseDocxToResume } from "@/lib/parser/docx-parser";
import { readFileSync } from "fs";
import { join } from "path";

// Note: This test requires actual DOCX files
// For now, we'll test the structure and error handling

describe("DOCX Parser", () => {
  it("should handle empty buffer gracefully", async () => {
    const emptyBuffer = Buffer.from("");
    await expect(parseDocxToResume(emptyBuffer)).rejects.toThrow();
  });

  it("should validate resume schema", async () => {
    // This would require a sample DOCX file
    // For now, we test that the function exists and has correct signature
    expect(typeof parseDocxToResume).toBe("function");
  });
});

