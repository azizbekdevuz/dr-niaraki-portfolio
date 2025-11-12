import { render, screen } from "@testing-library/react";
import SectionRenderer from "@/components/sections/SectionRenderer";
import { ResumeSection } from "@/types/resume";

describe("SectionRenderer", () => {
  const mockSection: ResumeSection = {
    id: "test-section",
    title: "Test Section",
    type: "default",
    content: ["Test content"],
  };

  it("renders default section for unknown type", () => {
    render(<SectionRenderer section={mockSection} />);
    expect(screen.getByText("Test Section")).toBeInTheDocument();
  });

  it("renders timeline section", () => {
    const timelineSection: ResumeSection = {
      ...mockSection,
      type: "timeline",
      content: [
        {
          title: "Test Item",
          date: "2024",
          description: "Test description",
        },
      ],
    };
    render(<SectionRenderer section={timelineSection} />);
    expect(screen.getByText("Test Section")).toBeInTheDocument();
  });

  it("renders list section", () => {
    const listSection: ResumeSection = {
      ...mockSection,
      type: "list",
      content: ["Item 1", "Item 2"],
    };
    render(<SectionRenderer section={listSection} />);
    expect(screen.getByText("Test Section")).toBeInTheDocument();
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });
});

