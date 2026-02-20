# AI Resume Builder

A premium resume builder application with ATS scoring, template switching, and PDF export capabilities.

## Features

- **Structured Resume Builder** - Fill in your information across multiple sections
- **ATS Scoring** - Get real-time feedback on your resume quality (0-100 score)
- **Template Switching** - Choose from Classic, Modern, and Minimal layouts
- **Color Themes** - Customize with 5 accent colors (Teal, Navy, Burgundy, Forest, Charcoal)
- **PDF Export** - Print-ready resumes with clean formatting
- **Plain-text Copy** - Easy pasting to job sites
- **Auto-save** - All data persists to localStorage
- **Mobile Responsive** - Works on all devices

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/builder` | Resume builder with form sections |
| `/preview` | Resume preview with export options |
| `/proof` | Standalone proof page |
| `/rb/01-problem` - `/rb/08-ship` | Build track steps |
| `/rb/proof` | Final submission proof page |

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Turbopack

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mohammedzufar/AI-Resume-Builder.git
cd AI-Resume-Builder
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## How to Use

1. **Go to `/builder`** to create your resume
2. **Fill in your information:**
   - Personal Info (name, email, phone, location)
   - Professional Summary
   - Education
   - Work Experience
   - Projects (with tech stack)
   - Skills (Technical, Soft, Tools)
   - Links (GitHub, LinkedIn)
3. **Choose Template** - Classic, Modern, or Minimal
4. **Pick Color Theme** - Teal, Navy, Burgundy, Forest, or Charcoal
5. **Preview & Export** - Download PDF or copy as text
6. **All data saves automatically** to your browser

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Netlify

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

Or drag & drop the project folder to [app.netlify.com/drop](https://app.netlify.com/drop)

## Project Structure

```
kodnest-premium/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   ├── lib/             # Utilities and helpers
│   └── types/           # TypeScript types
├── public/              # Static assets
├── package.json
└── README.md
```

## License

MIT
