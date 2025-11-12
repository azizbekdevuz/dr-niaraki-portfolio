# DOCX Template Guidelines

This document explains how to structure your Word document for reliable parsing by the system.

## Basic Structure

Your document should follow this structure:

1. **Section Titles**: Use **blue Heading 1** style
2. **Content**: Regular paragraphs, lists, or structured data
3. **Optional Hints**: Add inline style hints in section titles

## Section Titles

### Required Format

Section titles must use:
- **Style**: Heading 1
- **Color**: Blue (RGB: 0, 0, 255 or similar)
- **Format**: Bold, large font

Example:
```
Education
```

### With Style Hints

You can force a specific layout by adding a style hint:

```
Education [style=timeline]
Publications [style=publications]
Projects [style=card-grid]
Skills [style=list]
```

Available styles:
- `timeline` - Chronological timeline layout
- `card-grid` - Grid of cards
- `list` - Simple bullet list
- `publications` - Academic publications format
- `default` - Generic paragraph format

## Content Structure

### Timeline Sections (Education, Experience)

Use paragraphs or lists with dates:

```
2020-2024: Ph.D. in Computer Science, University Name
- Thesis: "Your Thesis Title"
- Advisor: Dr. Advisor Name
```

Or structured format:
```
Ph.D. in Computer Science
University Name
2020-2024
Completed research on...
```

### List Sections (Skills, Awards)

Use bullet points:

```
- Programming: Python, JavaScript, TypeScript
- Frameworks: React, Next.js, Node.js
- Tools: Git, Docker, Kubernetes
```

### Publications Sections

One publication per paragraph:

```
"Title of Your Paper", Authors, Journal Name, 2024
```

Or structured:
```
Title: Your Paper Title
Authors: Author1, Author2, You
Journal: Journal Name
Year: 2024
```

### Card Grid Sections (Projects, Research)

Use paragraphs with titles and descriptions:

```
Project Name: Description of the project and its outcomes.
```

Or structured:
```
Project Title
Brief description of what the project does and its impact.
```

## Best Practices

1. **Consistency**: Use the same format throughout a section
2. **Clear Headings**: Make section titles descriptive
3. **Date Formats**: Use consistent date formats (YYYY, YYYY-MM, etc.)
4. **Lists**: Use Word's built-in bullet/numbered lists
5. **Avoid**: Complex tables, images (unless needed), merged cells

## Example Document Structure

```
[Blue Heading 1] Education [style=timeline]

2020-2024: Ph.D. in Computer Science
University Name
- Thesis: "Advanced Algorithms"
- GPA: 4.0

2018-2020: M.S. in Computer Science
Another University
- Specialization: Machine Learning

[Blue Heading 1] Publications [style=publications]

"Paper Title 1", Author1, Author2, Journal of Science, 2024

"Paper Title 2", Author1, You, Conference Proceedings, 2023

[Blue Heading 1] Skills [style=list]

- Programming Languages: Python, JavaScript, TypeScript
- Frameworks: React, Next.js
- Tools: Git, Docker

[Blue Heading 1] Research Projects [style=card-grid]

Machine Learning Framework
Developed a novel framework for distributed machine learning...

Data Analysis Tool
Created a tool for analyzing large-scale datasets...
```

## Troubleshooting

### Sections Not Appearing

- Ensure section titles use **blue Heading 1** style
- Check that titles are not just bold text
- Verify the color is actually blue (not just dark)

### Content Not Parsing Correctly

- Use consistent formatting within sections
- Avoid special characters that might break parsing
- Use Word's built-in list formatting

### Wrong Layout Style

- Add `[style=desired-style]` to the section title
- Check that the style name is valid (see list above)
- Ensure the hint is inside the heading, not separate text

## Need Help?

If you encounter parsing issues:
1. Check the parse warnings in the admin preview
2. Review this guide for formatting requirements
3. Contact support with your document structure

