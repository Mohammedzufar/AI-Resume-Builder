import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl md:text-6xl font-medium tracking-tight text-neutral-900 mb-6">
          Build a Resume
          <br />
          That Gets Read.
        </h1>
        
        <p className="text-lg text-neutral-500 mb-10 max-w-lg mx-auto leading-relaxed">
          A clean, professional resume builder focused on clarity and impact. 
          No gimmicks. Just results.
        </p>

        <Link
          href="/builder"
          className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white font-medium rounded-lg hover:bg-neutral-700 transition-colors"
        >
          Start Building
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </main>
  );
}
