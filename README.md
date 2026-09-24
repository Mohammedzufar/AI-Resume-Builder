# 🤖 AI Resume Builder

A modern resume-building web application that helps users create professional, ATS-friendly resumes with customizable templates, color themes, live preview, and PDF export.

🌐 **Live Demo:** [AI Resume Builder](https://aibuilderresume.netlify.app/?utm_source=chatgpt.com)

📂 **GitHub:** [AI Resume Builder Repository](https://github.com/Mohammedzufar/AI-Resume-Builder?utm_source=chatgpt.com)

---

## ✨ Features

### 📝 Structured Resume Builder

Create and organize your resume through dedicated sections:

* Personal Information
* Professional Summary
* Education
* Work Experience
* Projects
* Skills
* Social & Professional Links

### 📊 ATS Scoring

Get a real-time resume quality score from **0–100** with feedback designed to help improve your resume for Applicant Tracking Systems (ATS).

### 🎨 Resume Templates

Choose from multiple professional layouts:

* Classic
* Modern
* Minimal

### 🌈 Color Themes

Customize your resume using different accent colors:

* Teal
* Navy
* Burgundy
* Forest
* Charcoal

### 📄 PDF Export

Generate a clean, print-ready version of your resume that can be saved or printed as a PDF.

### 📋 Plain-Text Copy

Copy your resume as plain text for easy pasting into:

* Job application forms
* Career portals
* Online profiles
* Application systems

### 💾 Auto-Save

Resume data is automatically stored in the browser using **localStorage**, allowing users to continue working without losing their information.

### 📱 Responsive Design

The application is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile

---

## 🖥️ Application Pages

| Route                            | Description                       |
| -------------------------------- | --------------------------------- |
| `/`                              | Home page                         |
| `/builder`                       | Resume builder and form sections  |
| `/preview`                       | Resume preview and export options |
| `/proof`                         | Standalone proof page             |
| `/rb/01-problem` – `/rb/08-ship` | Resume builder development track  |
| `/rb/proof`                      | Final submission proof page       |

---

## 🛠️ Tech Stack

| Technology       | Purpose                                 |
| ---------------- | --------------------------------------- |
| **Next.js 16**   | React framework and application routing |
| **React 19**     | User interface                          |
| **TypeScript**   | Type-safe development                   |
| **Tailwind CSS** | Styling and responsive design           |
| **Turbopack**    | Fast development and bundling           |
| **localStorage** | Client-side resume data persistence     |
| **Netlify**      | Deployment                              |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/) 18 or later
* npm or yarn
* Git

### 1. Clone the Repository

```bash
git clone https://github.com/Mohammedzufar/AI-Resume-Builder.git
```

### 2. Navigate to the Project

```bash
cd AI-Resume-Builder
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

---

## 🏗️ Build for Production

Create an optimized production build:

```bash
npm run build
```

### Start the Production Server

```bash
npm start
```

The application will run using the production build.

---

## 📖 How to Use

### Step 1 — Open the Builder

Navigate to:

```text
/builder
```

### Step 2 — Enter Your Information

Fill in your:

* 👤 Personal information
* 📝 Professional summary
* 🎓 Education
* 💼 Work experience
* 🚀 Projects
* 🛠️ Technical skills
* 🤝 Soft skills
* 🔧 Tools
* 🔗 GitHub and LinkedIn links

### Step 3 — Select a Template

Choose between:

* Classic
* Modern
* Minimal

### Step 4 — Customize the Theme

Select an accent color that matches your preferred resume style.

### Step 5 — Review Your ATS Score

Check the generated ATS score and use the feedback to improve your resume.

### Step 6 — Preview Your Resume

Go to the preview page to see how your resume will look.

### Step 7 — Export

You can:

* 📄 Export your resume as PDF
* 📋 Copy the resume as plain text

Your information is automatically saved in your browser.

---

## 📂 Project Structure

```text
AI-Resume-Builder/
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── builder/
│   │   ├── preview/
│   │   └── ...
│   │
│   ├── components/
│   │   └── ...
│   │
│   ├── lib/
│   │   └── ...
│   │
│   └── types/
│       └── ...
│
├── public/
│   └── ...
│
├── package.json
├── next.config.*
├── tailwind.config.*
└── README.md
```

> The exact structure may change as the project evolves.

---

## 🌐 Deployment

The application is currently deployed on **Netlify**.

### Live Application

[https://aibuilderresume.netlify.app/](https://aibuilderresume.netlify.app/?utm_source=chatgpt.com)

### Deploy with Netlify CLI

Install the Netlify CLI:

```bash
npm install -g netlify-cli
```

Log in:

```bash
netlify login
```

Deploy the production version:

```bash
netlify deploy --prod
```

You can also deploy through the Netlify dashboard by connecting your GitHub repository.

---

## 🚀 Future Improvements

Possible improvements for future versions include:

* 🔐 User authentication
* ☁️ Cloud-based resume storage
* 🤖 AI-powered resume suggestions
* 🎯 Job-description-based ATS optimization
* 📊 Detailed ATS analysis
* ✉️ AI-generated cover letters
* 🔗 Shareable resume links
* 📚 More resume templates
* 🌍 Multiple language support
* 📈 Resume version management
* 🔄 Cross-device synchronization

---

## 🎯 Project Goals

The main goals of this project are to make resume creation:

* Simple
* Fast
* Professional
* Customizable
* ATS-friendly
* Accessible across devices

The application combines resume creation, customization, ATS feedback, and exporting into a single workflow.

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Mohammed Zufar Baig**

B.E. — Information Science & Engineering

### Interests

* Java Development
* Full-Stack Development
* React
* Web Development
* Software Engineering

---

⭐ If you find this project useful, consider giving the repository a star!
