(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,27225,18993,73689,e=>{"use strict";let t="ai-resume-builder-state",s=[{step:1,completed:!1,artifactUploaded:!1},{step:2,completed:!1,artifactUploaded:!1},{step:3,completed:!1,artifactUploaded:!1},{step:4,completed:!1,artifactUploaded:!1},{step:5,completed:!1,artifactUploaded:!1},{step:6,completed:!1,artifactUploaded:!1},{step:7,completed:!1,artifactUploaded:!1},{step:8,completed:!1,artifactUploaded:!1}];function a(){let e=localStorage.getItem(t);if(e)try{return JSON.parse(e)}catch{}return{steps:s,currentStep:1,lovableLink:"",githubLink:"",deployLink:""}}function r(e){localStorage.setItem(t,JSON.stringify(e))}function l(e,t,s){let a={...e,steps:e.steps.map(e=>e.step===t?{...e,artifactUploaded:!0,artifactUrl:s}:e)};return r(a),a}function i(e,t){let s={...e,steps:e.steps.map(e=>e.step===t?{...e,completed:!0}:e),currentStep:Math.min(t+1,9)};return r(s),s}function n(e,t){if(1===t)return!0;if(9===t)return e.steps.every(e=>e.completed);let s=e.steps.find(e=>e.step===t-1);return s?.completed===!0}function o(e,t){let s=e.steps.find(e=>e.step===t);return s?.artifactUploaded===!0}e.s(["canAccessStep",()=>n,"canProceedToNext",()=>o,"loadState",()=>a,"markStepComplete",()=>i,"updateStepArtifact",()=>l],27225);var d=e.i(43476);function c({buildState:e,stepNumber:t,isProofPage:s=!1}){return(0,d.jsxs)("header",{className:"bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-lg",children:[(0,d.jsxs)("div",{className:"flex items-center gap-3",children:[(0,d.jsx)("div",{className:"w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-sm",children:"AI"}),(0,d.jsx)("h1",{className:"text-lg font-semibold",children:"AI Resume Builder"})]}),(0,d.jsx)("div",{className:"text-center",children:(0,d.jsx)("span",{className:"text-slate-300 text-sm",children:s?"Project 3 — Proof of Completion":`Project 3 — Step ${t} of 8`})}),(0,d.jsx)("div",{className:"flex items-center gap-3",children:(()=>{if(s)return e.steps.every(e=>e.completed)?(0,d.jsx)("span",{className:"px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full",children:"Ready to Ship"}):(0,d.jsx)("span",{className:"px-3 py-1 bg-yellow-500 text-white text-sm font-medium rounded-full",children:"In Progress"});let a=e.steps.find(e=>e.step===t);return a?.completed?(0,d.jsx)("span",{className:"px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full",children:"Completed"}):a?.artifactUploaded?(0,d.jsx)("span",{className:"px-3 py-1 bg-blue-500 text-white text-sm font-medium rounded-full",children:"Artifact Uploaded"}):(0,d.jsx)("span",{className:"px-3 py-1 bg-gray-500 text-white text-sm font-medium rounded-full",children:"In Progress"})})()})]})}e.s(["default",()=>c],18993);var m=e.i(22016);function p({buildState:e,currentStep:t,isProofPage:s=!1}){return(0,d.jsx)("div",{className:"bg-slate-800 border-b border-slate-700",children:(0,d.jsxs)("div",{className:"flex items-center px-4 py-3 gap-1 overflow-x-auto",children:[[{num:1,label:"Problem",path:"/rb/01-problem"},{num:2,label:"Market",path:"/rb/02-market"},{num:3,label:"Architecture",path:"/rb/03-architecture"},{num:4,label:"HLD",path:"/rb/04-hld"},{num:5,label:"LLD",path:"/rb/05-lld"},{num:6,label:"Build",path:"/rb/06-build"},{num:7,label:"Test",path:"/rb/07-test"},{num:8,label:"Ship",path:"/rb/08-ship"}].map(s=>{let a=n(e,s.num),r=t===s.num,l=e.steps.find(e=>e.step===s.num)?.completed,i=e.steps.find(e=>e.step===s.num)?.artifactUploaded;return(0,d.jsxs)(m.default,{href:a?s.path:"#",className:`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all
                ${r?"bg-blue-600 text-white":l?"bg-green-600/20 text-green-400 border border-green-600/30":i?"bg-blue-600/20 text-blue-400 border border-blue-600/30":a?"bg-slate-700 text-slate-300 hover:bg-slate-600":"bg-slate-800 text-slate-500 cursor-not-allowed"}
              `,children:[(0,d.jsx)("span",{className:`
                w-5 h-5 rounded-full flex items-center justify-center text-xs
                ${r?"bg-white text-blue-600":"bg-slate-600 text-slate-300"}
              `,children:l?"✓":s.num}),(0,d.jsx)("span",{children:s.label}),i&&!l&&(0,d.jsx)("span",{className:"w-2 h-2 bg-blue-400 rounded-full"})]},s.num)}),(0,d.jsxs)(m.default,{href:"/rb/proof",className:`
            flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ml-2
            ${s?"bg-purple-600 text-white":e.steps.every(e=>e.completed)?"bg-purple-600/20 text-purple-400 border border-purple-600/30 hover:bg-purple-600/30":"bg-slate-800 text-slate-500 cursor-not-allowed"}
          `,children:[(0,d.jsx)("span",{className:"w-5 h-5 rounded-full bg-slate-600 text-slate-300 flex items-center justify-center text-xs",children:"✓"}),(0,d.jsx)("span",{children:"Proof"})]})]})})}e.s(["default",()=>p],73689)},38844,e=>{"use strict";var t=e.i(43476),s=e.i(71645),a=e.i(27225),r=e.i(18993),l=e.i(73689);function i({buildState:e,stepNumber:r,promptText:l,onStateChange:i}){let[n,o]=(0,s.useState)(""),[d,c]=(0,s.useState)(!1),[m,p]=(0,s.useState)(!1),u=e.steps.find(e=>e.step===r),x=(0,a.canProceedToNext)(e,r);return(0,t.jsxs)("div",{className:"w-full lg:w-[30%] bg-slate-50 border-l border-slate-200 flex flex-col h-full",children:[(0,t.jsx)("div",{className:"p-4 border-b border-slate-200 bg-white",children:(0,t.jsxs)("h3",{className:"font-semibold text-slate-800 flex items-center gap-2",children:[(0,t.jsx)("span",{className:"w-6 h-6 bg-blue-600 text-white rounded flex items-center justify-center text-xs",children:"🚀"}),"Build Panel"]})}),(0,t.jsxs)("div",{className:"flex-1 overflow-y-auto p-4 space-y-4",children:[(0,t.jsxs)("div",{className:"bg-white rounded-lg border border-slate-200 p-4 shadow-sm",children:[(0,t.jsx)("label",{className:"block text-sm font-medium text-slate-700 mb-2",children:"Copy This Into Lovable"}),(0,t.jsxs)("div",{className:"relative",children:[(0,t.jsx)("textarea",{readOnly:!0,value:l,className:"w-full h-48 p-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg resize-none font-mono"}),(0,t.jsx)("button",{onClick:()=>{navigator.clipboard.writeText(l),p(!0),setTimeout(()=>p(!1),2e3)},className:"absolute top-2 right-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors",children:m?"Copied!":"Copy"})]})]}),(0,t.jsxs)("a",{href:"https://lovable.dev",target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium rounded-lg transition-all shadow-md",children:[(0,t.jsx)("span",{children:"⚡"}),"Build in Lovable",(0,t.jsx)("span",{children:"→"})]}),(0,t.jsxs)("div",{className:"bg-white rounded-lg border border-slate-200 p-4 shadow-sm",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between mb-3",children:[(0,t.jsx)("label",{className:"text-sm font-medium text-slate-700",children:"Step Artifact"}),u?.artifactUploaded&&(0,t.jsx)("span",{className:"text-xs text-green-600 font-medium",children:"✓ Uploaded"})]}),!d&&!u?.artifactUploaded&&(0,t.jsx)("button",{onClick:()=>c(!0),className:"w-full py-2.5 border-2 border-dashed border-slate-300 hover:border-blue-500 text-slate-500 hover:text-blue-600 rounded-lg transition-colors text-sm",children:"+ Add Screenshot / Link"}),(d||u?.artifactUploaded)&&(0,t.jsxs)("div",{className:"space-y-3",children:[(0,t.jsx)("input",{type:"text",placeholder:"Paste image URL or screenshot link...",value:u?.artifactUrl||n,onChange:e=>o(e.target.value),disabled:u?.artifactUploaded,className:"w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-100"}),!u?.artifactUploaded&&(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("button",{onClick:()=>{n.trim()&&(i((0,a.updateStepArtifact)(e,r,n.trim())),c(!1),o(""))},className:"flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors",children:"Upload"}),(0,t.jsx)("button",{onClick:()=>c(!1),className:"px-4 py-2 border border-slate-200 text-slate-600 text-sm rounded-lg hover:bg-slate-50",children:"Cancel"})]})]})]}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsx)("button",{disabled:!x||u?.completed,onClick:()=>{i((0,a.markStepComplete)(e,r))},className:`
              flex-1 py-2.5 rounded-lg font-medium text-sm transition-all
              ${x&&!u?.completed?"bg-green-600 hover:bg-green-700 text-white shadow-md":u?.completed?"bg-green-100 text-green-700 cursor-default":"bg-slate-100 text-slate-400 cursor-not-allowed"}
            `,children:u?.completed?"✓ Completed":"It Worked"}),!u?.completed&&(0,t.jsx)("button",{disabled:!x,className:`
                px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                ${x?"bg-red-50 text-red-600 hover:bg-red-100 border border-red-200":"bg-slate-100 text-slate-400 cursor-not-allowed"}
              `,children:"Error"})]}),(0,t.jsxs)("div",{className:"bg-slate-100 rounded-lg p-3",children:[(0,t.jsxs)("div",{className:"flex justify-between text-xs text-slate-600 mb-2",children:[(0,t.jsx)("span",{children:"Project Progress"}),(0,t.jsxs)("span",{children:[e.steps.filter(e=>e.completed).length,"/8 steps"]})]}),(0,t.jsx)("div",{className:"w-full h-2 bg-slate-200 rounded-full overflow-hidden",children:(0,t.jsx)("div",{className:"h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500",style:{width:`${e.steps.filter(e=>e.completed).length/8*100}%`}})})]})]})]})}var n=e.i(22016);function o({buildState:e,currentStep:s}){let r=(0,a.canProceedToNext)(e,s),l=8===s,i=e.steps.every(e=>e.completed);return(0,t.jsxs)("footer",{className:"bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-between",children:[(0,t.jsxs)(n.default,{href:["/rb/01-problem","/rb/02-market","/rb/03-architecture","/rb/04-hld","/rb/05-lld","/rb/06-build","/rb/07-test","/rb/08-ship"][s-2]||"/",className:"flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors",children:[(0,t.jsx)("span",{children:"←"}),(0,t.jsx)("span",{className:"text-sm font-medium",children:"Previous"})]}),(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("span",{className:"text-sm text-slate-500",children:["Step ",s," of 8"]}),(0,t.jsx)("div",{className:"flex gap-1",children:e.steps.map(e=>(0,t.jsx)("div",{className:`
                w-2 h-2 rounded-full
                ${e.completed?"bg-green-500":e.artifactUploaded?"bg-blue-400":"bg-slate-200"}
              `},e.step))})]}),(0,t.jsxs)(n.default,{href:r?l?i?"/rb/proof":"#":["/rb/01-problem","/rb/02-market","/rb/03-architecture","/rb/04-hld","/rb/05-lld","/rb/06-build","/rb/07-test","/rb/08-ship"][s]||"/rb/proof":"#",className:`
          flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
          ${r?"bg-blue-600 hover:bg-blue-700 text-white":"bg-slate-100 text-slate-400 cursor-not-allowed"}
        `,children:[(0,t.jsx)("span",{className:"text-sm font-medium",children:l?"View Proof":"Next"}),(0,t.jsx)("span",{children:"→"})]})]})}let d={1:{title:"Problem Definition",description:"Define the core problem your AI Resume Builder solves. Identify pain points in the current resume creation process.",promptText:`Build a Problem Definition page for an AI Resume Builder that includes:

1. Problem Statement: Job seekers struggle to create professional resumes that pass ATS systems
2. Pain Points:
   - Time-consuming manual formatting
   - Uncertainty about what recruiters look for
   - Difficulty tailoring resumes for different roles
   - Lack of feedback on resume quality
3. Target Users: Job seekers, career changers, recent graduates
4. Success Metrics: Resume approval rate, time saved, interview callbacks

Create a clean, professional layout with sections for each element above.`},2:{title:"Market Research",description:"Analyze the competitive landscape and identify your unique value proposition in the resume builder market.",promptText:`Build a Market Research page for an AI Resume Builder that includes:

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

Create comparison tables and visual market analysis.`},3:{title:"System Architecture",description:"Design the high-level system architecture including frontend, backend, and AI integration components.",promptText:`Build a System Architecture page for an AI Resume Builder that includes:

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

Create an interactive architecture diagram.`},4:{title:"High-Level Design (HLD)",description:"Create detailed high-level design documents covering database schema, API design, and user flows.",promptText:`Build a High-Level Design page for an AI Resume Builder that includes:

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

Create ER diagrams and flow charts.`},5:{title:"Low-Level Design (LLD)",description:"Define component-level designs, state management, and detailed implementation specifications.",promptText:`Build a Low-Level Design page for an AI Resume Builder that includes:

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

Include code snippets and component interaction diagrams.`},6:{title:"Build Implementation",description:"Implement the core features including resume editor, AI integration, and template system.",promptText:`Build the core AI Resume Builder application with:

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

Make it fully functional and responsive.`},7:{title:"Testing & QA",description:"Comprehensive testing including unit tests, integration tests, and user acceptance testing.",promptText:`Build a Testing & QA documentation page for an AI Resume Builder that includes:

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

Include test results and coverage reports.`},8:{title:"Ship & Deploy",description:"Deploy the application to production with CI/CD pipeline, monitoring, and documentation.",promptText:`Build a Ship & Deploy documentation page for an AI Resume Builder that includes:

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

Include deployment architecture and runbooks.`}};function c({stepNumber:e,children:n}){let[c,m]=(0,s.useState)((0,a.loadState)()),[p,u]=(0,s.useState)(!1);(0,s.useEffect)(()=>{u(!0),m((0,a.loadState)())},[]);let x=d[e]||{title:"Unknown Step",description:"No content available for this step.",promptText:""};return p?(0,t.jsxs)("div",{className:"min-h-screen bg-slate-100 flex flex-col",children:[(0,t.jsx)(r.default,{buildState:c,stepNumber:e}),(0,t.jsx)(l.default,{buildState:c,currentStep:e}),(0,t.jsxs)("div",{className:"flex-1 flex overflow-hidden",children:[(0,t.jsx)("main",{className:"flex-1 bg-white overflow-y-auto",children:(0,t.jsxs)("div",{className:"max-w-4xl mx-auto p-8",children:[(0,t.jsxs)("div",{className:"mb-8",children:[(0,t.jsx)("h2",{className:"text-3xl font-bold text-slate-800 mb-3",children:x.title}),(0,t.jsx)("p",{className:"text-lg text-slate-600 leading-relaxed",children:x.description})]}),n||(0,t.jsxs)("div",{className:"bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 p-12 text-center",children:[(0,t.jsx)("div",{className:"w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl",children:"📝"}),(0,t.jsxs)("h3",{className:"text-xl font-semibold text-slate-700 mb-2",children:["Step ",e," Content"]}),(0,t.jsx)("p",{className:"text-slate-500 max-w-md mx-auto",children:"Use the Build Panel on the right to generate this step in Lovable. Upload your artifact when complete."})]})]})}),(0,t.jsx)(i,{buildState:c,stepNumber:e,promptText:x.promptText,onStateChange:m})]}),(0,t.jsx)(o,{buildState:c,currentStep:e})]}):(0,t.jsx)("div",{className:"min-h-screen bg-slate-100 flex items-center justify-center",children:(0,t.jsx)("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"})})}e.s(["default",()=>c],38844)}]);