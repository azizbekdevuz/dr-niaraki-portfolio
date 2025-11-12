# Dr. Niaraki Portfolio

A Next.js-based academic portfolio system that allows professors to upload and manage their resume/CV through a Word document interface. The system automatically parses DOCX files, converts them to structured JSON, and renders them as a beautiful, accessible website.

## Features

- 🔐 **Secure Admin Area**: NextAuth authentication with device trust mechanism
- 📄 **DOCX Upload & Parsing**: Upload Word documents and automatically parse them into structured JSON
- 🎨 **Dynamic Rendering**: Automatically generates routes and renders sections with appropriate templates
- 🔄 **Auto-sync**: Commits parsed data to GitHub and triggers Vercel revalidation
- ♿ **Accessible**: WCAG-compliant with keyboard navigation and reduced motion support
- 🧪 **Well-tested**: Unit tests and E2E tests with Playwright
- 🚀 **Production-ready**: CI/CD pipeline, error monitoring, and comprehensive documentation

## Architecture

```
┌─────────────┐
│   Admin UI  │
│  /admin/*   │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  Upload API │────▶│ DOCX Parser   │────▶│ Resume JSON │
└─────────────┘     └──────────────┘     └──────┬──────┘
                                                  │
                                                  ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│ Public Site │◀────│ Section      │◀────│ GitHub/DB   │
│   /[section]│     │ Renderer     │     │ Storage     │
└─────────────┘     └──────────────┘     └─────────────┘
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Authentication**: NextAuth.js v5
- **Database**: MongoDB
- **Styling**: Tailwind CSS
- **Parsing**: mammoth (DOCX → HTML), jsdom (HTML → JSON)
- **Testing**: Jest, React Testing Library, Playwright
- **CI/CD**: GitHub Actions

## Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)
- (Optional) GitHub Personal Access Token
- (Optional) Vercel account for deployment

## Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd dr-niaraki-portfolio
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL`: Your app URL (e.g., `http://localhost:3000`)
- `MONGO_URI`: MongoDB connection string

Optional variables (see `.env.example` for details):
- `GITHUB_TOKEN`, `GITHUB_REPO_OWNER`, `GITHUB_REPO_NAME`: For GitHub commits
- `VERCEL_REVALIDATE_SECRET`, `VERCEL_REVALIDATE_URL`: For Vercel revalidation
- `CLOUDINARY_URL`: For image uploads
- `SENTRY_DSN`: For error tracking

### 3. Database Setup

#### Local MongoDB

```bash
# Install MongoDB locally or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### MongoDB Atlas

1. Create a cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Add it to `MONGO_URI` in `.env.local`

### 4. Create Admin User

You need to create an admin user before you can log in. Use the provided script:

**Option 1: Using npm script (TypeScript)**
```bash
npm run create-admin <email> <password> [name]
```

**Option 2: Using Node.js directly (JavaScript)**
```bash
node scripts/create-admin.js <email> <password> [name]
```

**Examples:**
```bash
# Create admin with email and password
npm run create-admin admin@example.com mySecurePassword123

# Create admin with email, password, and name
npm run create-admin admin@example.com mySecurePassword123 "Dr. Niaraki"
```

The script will:
- Connect to your MongoDB database
- Check if the user already exists
- Hash the password securely
- Create the admin user in the database

**Note:** Make sure your `.env.local` file has `MONGO_URI` set correctly before running this script.

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for admin access.

## Usage

### For Professors: Uploading a Resume

1. **Prepare Your Word Document**:
   - Use **blue Heading 1** styles for section titles (e.g., "Education", "Publications")
   - Use regular text for content
   - Add inline hints like `[style=timeline]` in section titles to force a layout style
   - See `docs/docx-template-guidelines.md` for detailed instructions

2. **Login to Admin**:
   - Go to `/admin/login`
   - Enter your credentials
   - Trust your device when prompted

3. **Upload DOCX**:
   - Go to `/admin/upload`
   - Select your `.docx` file
   - Click "Upload & Parse"
   - Review the parse preview and warnings
   - Click "Publish Resume" to save

4. **Verify**:
   - Check the public site - your resume should be updated
   - Sections are automatically available at `/[section-slug]`

### Managing Devices

- View trusted devices at `/admin/devices`
- Revoke access for any device
- Each new device requires trust after login

## Development

### Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript type check
npm test             # Run unit tests
npm run test:e2e     # Run E2E tests
npm run format       # Format code with Prettier
```

### Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin area (protected)
│   ├── api/               # API routes
│   ├── [section]/         # Dynamic section pages
│   └── page.tsx           # Home page
├── components/
│   ├── admin/             # Admin UI components
│   └── sections/         # Section renderers
├── lib/                   # Utilities and helpers
│   ├── parser/           # DOCX parsing logic
│   ├── auth.ts           # NextAuth config
│   ├── github.ts         # GitHub integration
│   └── mongodb.ts        # Database connection
├── models/                # Database models
└── types/                 # TypeScript types
```

### Adding New Section Templates

1. Create a new component in `src/components/sections/` (e.g., `CustomSection.tsx`)
2. Add the type to `ResumeSection["type"]` in `src/types/resume.ts`
3. Update `SectionRenderer.tsx` to map the new type
4. Add icon/color mapping in the parser if needed

### Extending the Parser

The parser (`src/lib/parser/docx-parser.ts`) can be extended to:
- Support more document structures
- Add new inline hints
- Improve content extraction
- Handle edge cases

See inline comments in the parser for guidance.

## Testing

### Unit Tests

```bash
npm test
```

Tests are located in `src/__tests__/` and cover:
- Parser logic
- Component rendering
- Utility functions

### E2E Tests

```bash
npm run test:e2e
```

E2E tests (`e2e/`) cover:
- Admin login flow
- Device trust
- Upload and publish flow
- Public site rendering

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

The app will automatically:
- Build on push to main
- Trigger revalidation after resume updates (if configured)

### Other Platforms

The app can be deployed to any Node.js hosting platform. Ensure:
- MongoDB is accessible
- Environment variables are set
- Build command: `npm run build`
- Start command: `npm start`

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXTAUTH_SECRET` | Yes | Secret for NextAuth session encryption |
| `NEXTAUTH_URL` | Yes | Base URL of your application |
| `MONGO_URI` | Yes | MongoDB connection string |
| `GITHUB_TOKEN` | No | GitHub token for committing resume.json |
| `GITHUB_REPO_OWNER` | No* | GitHub repo owner (*required if using GitHub) |
| `GITHUB_REPO_NAME` | No* | GitHub repo name (*required if using GitHub) |
| `VERCEL_REVALIDATE_SECRET` | No | Secret for Vercel revalidation webhook |
| `VERCEL_REVALIDATE_URL` | No | Vercel deployment URL |
| `CLOUDINARY_URL` | No | Cloudinary URL for image uploads |
| `SENTRY_DSN` | No | Sentry DSN for error tracking |

## Troubleshooting

### "Device not trusted" error
- Make sure you've clicked "Trust This Device" after login
- Check that device fingerprinting is working (check browser console)

### Parsing errors
- Ensure your DOCX uses blue Heading 1 for sections
- Check parse warnings in the admin preview
- See `docs/docx-template-guidelines.md` for formatting requirements

### MongoDB connection issues
- Verify `MONGO_URI` is correct
- Check MongoDB is running (if local)
- Verify network access (if Atlas)

## Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Run linting and tests
5. Submit a pull request

## License

[Your License Here]

## Support

For issues and questions, please open a GitHub issue.
