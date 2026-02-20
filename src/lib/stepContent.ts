import { StepContent } from '@/types';

export const stepContents: Record<number, StepContent> = {
  1: {
    title: 'Problem Definition',
    description: 'Define the core problem your AI Resume Builder solves. Identify pain points in the current resume creation process.',
    promptText: `Build a Problem Definition page for an AI Resume Builder that includes:

1. Problem Statement: Job seekers struggle to create professional resumes that pass ATS systems
2. Pain Points:
   - Time-consuming manual formatting
   - Uncertainty about what recruiters look for
   - Difficulty tailoring resumes for different roles
   - Lack of feedback on resume quality
3. Target Users: Job seekers, career changers, recent graduates
4. Success Metrics: Resume approval rate, time saved, interview callbacks

Create a clean, professional layout with sections for each element above.`,
  },
  2: {
    title: 'Market Research',
    description: 'Analyze the competitive landscape and identify your unique value proposition in the resume builder market.',
    promptText: `Build a Market Research page for an AI Resume Builder that includes:

1. Market Size: Global resume builder market analysis
2. Competitors:
   - Resume.io
   - Canva Resume Builder
   - Zety
   - Novoresume
3. Differentiation: AI-powered content suggestions, ATS optimization, real-time feedback
4. Target Market Segments:
   - Entry-level professionals
   - Mid-career professionals
   - Career changers
5. Pricing Strategy: Freemium model with premium AI features

Create comparison tables and visual market analysis.`,
  },
  3: {
    title: 'System Architecture',
    description: 'Design the high-level system architecture including frontend, backend, and AI integration components.',
    promptText: `Build a System Architecture page for an AI Resume Builder that includes:

1. Architecture Overview:
   - Frontend: Next.js + React + Tailwind CSS
   - Backend: Node.js API routes
   - Database: PostgreSQL for user data, resumes
   - AI: OpenAI GPT-4 for content generation
   - Storage: AWS S3 for resume files

2. Component Diagram:
   - User Interface Layer
   - API Gateway Layer
   - Business Logic Layer
   - Data Access Layer
   - External Services Layer

3. Tech Stack Justification
4. Scalability Considerations

Create an interactive architecture diagram.`,
  },
  4: {
    title: 'High-Level Design (HLD)',
    description: 'Create detailed high-level design documents covering database schema, API design, and user flows.',
    promptText: `Build a High-Level Design page for an AI Resume Builder that includes:

1. Database Schema:
   - Users table (id, email, name, created_at)
   - Resumes table (id, user_id, title, content, template_id)
   - Templates table (id, name, structure, styles)
   - AI_Suggestions table (id, resume_id, suggestion, accepted)

2. API Endpoints:
   - POST /api/resumes - Create new resume
   - GET /api/resumes/:id - Get resume
   - PUT /api/resumes/:id - Update resume
   - POST /api/ai/suggest - Get AI content suggestions
   - POST /api/ai/ats-check - ATS compatibility check

3. User Flows:
   - Sign up → Create resume → AI suggestions → Download
   - Template selection → Content input → Preview → Export

Create ER diagrams and flow charts.`,
  },
  5: {
    title: 'Low-Level Design (LLD)',
    description: 'Define component-level designs, state management, and detailed implementation specifications.',
    promptText: `Build a Low-Level Design page for an AI Resume Builder that includes:

1. Component Hierarchy:
   - App (root)
     - Layout (navigation, footer)
     - ResumeBuilder (main container)
       - TemplateSelector
       - ResumeEditor
         - PersonalInfoSection
         - ExperienceSection
         - EducationSection
         - SkillsSection
       - AIAssistantPanel
       - PreviewPanel
       - ExportOptions

2. State Management:
   - Global: User auth, current resume ID
   - Local: Form inputs, UI states
   - Server: Resume data, AI suggestions

3. Key Functions:
   - generateResumePDF()
   - analyzeATSCompatibility()
   - getAISuggestions()
   - autoSaveResume()

4. Error Handling Strategy
5. Performance Optimizations

Include code snippets and component interaction diagrams.`,
  },
  6: {
    title: 'Build Implementation',
    description: 'Implement the core features including resume editor, AI integration, and template system.',
    promptText: `Build the core AI Resume Builder application with:

1. Resume Editor:
   - Rich text editing for all sections
   - Drag-and-drop section reordering
   - Real-time preview
   - Auto-save functionality

2. AI Integration:
   - "Improve with AI" button for each section
   - ATS score checker
   - Keyword suggestions based on job description
   - Grammar and tone improvements

3. Template System:
   - 5 professional templates
   - Modern, Classic, Creative, Minimal, Technical
   - Color scheme customization
   - Font selection

4. Export Options:
   - PDF export
   - Word document export
   - Shareable link

Make it fully functional and responsive.`,
  },
  7: {
    title: 'Testing & QA',
    description: 'Comprehensive testing including unit tests, integration tests, and user acceptance testing.',
    promptText: `Build a Testing & QA documentation page for an AI Resume Builder that includes:

1. Test Coverage:
   - Unit Tests: Component rendering, utility functions
   - Integration Tests: API endpoints, database operations
   - E2E Tests: Complete user flows

2. Test Cases:
   - Resume creation flow
   - AI suggestion acceptance/rejection
   - PDF export functionality
   - ATS scoring accuracy
   - Cross-browser compatibility

3. Performance Testing:
   - Page load times < 2s
   - AI response time < 5s
   - PDF generation < 3s

4. Security Testing:
   - Input validation
   - XSS prevention
   - Data encryption

Include test results and coverage reports.`,
  },
  8: {
    title: 'Ship & Deploy',
    description: 'Deploy the application to production with CI/CD pipeline, monitoring, and documentation.',
    promptText: `Build a Ship & Deploy documentation page for an AI Resume Builder that includes:

1. Deployment Setup:
   - Vercel for frontend hosting
   - Railway/Render for backend
   - Supabase for database
   - AWS S3 for file storage

2. CI/CD Pipeline:
   - GitHub Actions workflow
   - Automated testing on PR
   - Staging → Production promotion
   - Rollback strategy

3. Environment Configuration:
   - Environment variables
   - Feature flags
   - API keys management

4. Monitoring & Analytics:
   - Error tracking (Sentry)
   - Usage analytics
   - Performance monitoring
   - Uptime alerts

5. Documentation:
   - User guide
   - API documentation
   - Admin dashboard

Include deployment architecture and runbooks.`,
  },
};

export function getStepContent(stepNumber: number): StepContent {
  return (
    stepContents[stepNumber] || {
      title: 'Unknown Step',
      description: 'No content available for this step.',
      promptText: '',
    }
  );
}
