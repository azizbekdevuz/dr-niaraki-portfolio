import { ResumeSection } from "@/types/resume";
import Timeline from "./Timeline";
import CardGrid from "./CardGrid";
import List from "./List";
import PublicationsList from "./PublicationsList";
import PatentsList from "./PatentsList";
import DefaultSection from "./DefaultSection";

interface SectionRendererProps {
  section: ResumeSection;
}

/**
 * SectionRenderer component
 * Maps section types to appropriate rendering components
 */
export default function SectionRenderer({ section }: SectionRendererProps) {
  switch (section.type) {
    case "timeline":
      return <Timeline section={section} />;
    case "card-grid":
      return <CardGrid section={section} />;
    case "list":
      return <List section={section} />;
    case "publications":
      return <PublicationsList section={section} />;
    case "patents":
      return <PatentsList section={section} />;
    default:
      return <DefaultSection section={section} />;
  }
}

