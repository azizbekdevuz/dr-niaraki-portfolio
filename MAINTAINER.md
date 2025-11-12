# Maintainer Guide

This document is for developers maintaining and extending the codebase.

## Code Structure

### Architecture Overview

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin pages (protected by middleware)
│   │   ├── login/        # Login page
│   │   ├── upload/       # Upload page
│   │   └── devices/      # Device management
│   ├── api/              # API routes
│   │   ├── auth/        # NextAuth handlers
│   │   ├── admin/       # Admin API routes
│   │   └── resume/      # Public resume API
│   ├── [section]/       # Dynamic section pages
│   └── page.tsx         # Home page
├── components/
│   ├── admin/           # Admin UI components
│   └── sections/       # Section renderers
├── lib/                 # Core utilities
│   ├── parser/         # DOCX parsing
│   ├── auth.ts         # NextAuth config
│   ├── github.ts       # GitHub integration
│   └── mongodb.ts      # DB connection
├── models/              # Database models
└── types/               # TypeScript definitions
```

## Key Components

### Parser (`src/lib/parser/docx-parser.ts`)

The parser converts DOCX → HTML → JSON. Key functions:

- `parseDocxToResume()`: Main entry point
- `parseHtmlContent()`: Converts HTML to structured elements
- `groupIntoSections()`: Groups elements by headings
- `createSection()`: Creates section objects

**To extend parsing:**
1. Modify `parseHtmlContent()` to handle new HTML structures
2. Update `createSection()` to process new content types
3. Add new section type detection in `determineSectionType()`

### Section Renderer (`src/components/sections/SectionRenderer.tsx`)

Maps section types to React components.

**To add a new section type:**
1. Create component in `src/components/sections/`
2. Add type to `ResumeSection["type"]` in `src/types/resume.ts`
3. Add case in `SectionRenderer.tsx`
4. Update parser to recognize the type

### Database Models (`src/models/`)

MongoDB models using the native driver.

**Models:**
- `User`: Admin users
- `Device`: Trusted devices
- `UploadLog`: Upload history

**To add a new model:**
1. Create file in `src/models/`
2. Define interface and class
3. Use `getDatabase()` from `src/lib/mongodb.ts`

## Adding Features

### New Section Template

1. **Create Component** (`src/components/sections/NewTemplate.tsx`):
```tsx
import { ResumeSection } from "@/types/resume";

export default function NewTemplate({ section }: { section: ResumeSection }) {
  // Your rendering logic
}
```

2. **Add Type** (`src/types/resume.ts`):
```typescript
type: z.enum([..., "new-template"])
```

3. **Register** (`src/components/sections/SectionRenderer.tsx`):
```tsx
case "new-template":
  return <NewTemplate section={section} />;
```

4. **Parser Support** (optional, in `src/lib/parser/docx-parser.ts`):
```typescript
if (titleLower.includes("new-keyword")) {
  return "new-template";
}
```

### New API Endpoint

1. Create route file: `src/app/api/your-endpoint/route.ts`
2. Export handlers: `GET`, `POST`, etc.
3. Add authentication if needed:
```typescript
const session = await getServerSession(authOptions);
if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
```

### New Admin Feature

1. Create page: `src/app/admin/your-feature/page.tsx`
2. Add link in `src/app/admin/page.tsx`
3. Protect with middleware (automatic for `/admin/*`)

## Testing

### Unit Tests

Location: `src/__tests__/`

Run: `npm test`

**Writing tests:**
- Test pure functions (parsers, utilities)
- Mock external dependencies
- Use React Testing Library for components

### E2E Tests

Location: `e2e/`

Run: `npm run test:e2e`

**Writing E2E tests:**
- Test user flows end-to-end
- Use Playwright's page object model for complex flows
- Set up test data in `beforeEach`

## Database Migrations

Currently, the app uses MongoDB's flexible schema. For schema changes:

1. Update TypeScript interfaces in `src/models/`
2. Add migration script if needed (create `scripts/migrations/`)
3. Update existing data if structure changed

## Deployment

### Environment Variables

All secrets must be in environment variables. Never commit:
- Passwords
- API keys
- Database URIs with credentials

### Build Process

1. `npm ci` - Install dependencies
2. `npm run typecheck` - Type check
3. `npm run lint` - Lint
4. `npm test` - Run tests
5. `npm run build` - Build Next.js app

### Vercel Deployment

1. Connect GitHub repo
2. Set environment variables
3. Deploy automatically on push

## Debugging

### Common Issues

**Parser not working:**
- Check DOCX structure matches guidelines
- Review parse warnings in admin UI
- Test with sample document

**Authentication issues:**
- Verify `NEXTAUTH_SECRET` is set
- Check MongoDB connection
- Review NextAuth logs

**Device trust not working:**
- Check browser console for fingerprint errors
- Verify device registration API
- Check MongoDB device collection

### Logging

- Server logs: Check Vercel logs or console
- Client logs: Browser console
- Errors: Sentry (if configured)

## Performance

### Optimization Tips

1. **Images**: Use Next.js `Image` component
2. **Fonts**: Preload in `layout.tsx`
3. **API Routes**: Cache responses where appropriate
4. **Database**: Index frequently queried fields

### Monitoring

- Use Vercel Analytics
- Set up Sentry for errors
- Monitor MongoDB performance

## Security

### Best Practices

1. **Authentication**: Always check session in API routes
2. **Device Trust**: Require for sensitive operations
3. **File Uploads**: Validate MIME type and size
4. **Rate Limiting**: Consider adding for upload endpoint
5. **Input Validation**: Use Zod schemas

### Security Checklist

- [ ] All API routes check authentication
- [ ] Device trust required for uploads
- [ ] File uploads validated (type, size)
- [ ] No secrets in code
- [ ] Environment variables documented
- [ ] Dependencies up to date (Dependabot)

## Contributing

1. Create feature branch
2. Write tests
3. Update documentation
4. Run linting and tests
5. Submit PR with description

## Questions?

- Check existing code for patterns
- Review Next.js and NextAuth docs
- Open an issue for discussion

