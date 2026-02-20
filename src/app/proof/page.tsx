'use client';

import { useState } from 'react';

export default function ProofPage() {
  const [artifacts, setArtifacts] = useState({
    lovableLink: '',
    githubLink: '',
    deployLink: '',
  });

  const handleInputChange = (field: keyof typeof artifacts, value: string) => {
    setArtifacts(prev => ({ ...prev, [field]: value }));
  };

  const handleCopySubmission = () => {
    const submission = `
AI Resume Builder — Final Submission
=====================================

Project Links:
- Lovable: ${artifacts.lovableLink || 'Not provided'}
- GitHub: ${artifacts.githubLink || 'Not provided'}
- Deploy: ${artifacts.deployLink || 'Not provided'}

Status: Submitted for Review
    `.trim();

    navigator.clipboard.writeText(submission);
    alert('Submission copied to clipboard!');
  };

  return (
    <main className="min-h-screen pt-16">
      <div className="max-w-2xl mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-medium mb-2 text-neutral-900">Proof of Completion</h1>
          <p className="text-neutral-500">
            Submit your project artifacts and links for review.
          </p>
        </div>

        <div className="space-y-6">
          {/* Artifact Links */}
          <section className="p-6 border border-neutral-200 rounded-xl">
            <h2 className="text-lg font-medium mb-4 text-neutral-900">Project Links</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-500 mb-2">
                  Lovable Project URL
                </label>
                <input
                  type="url"
                  value={artifacts.lovableLink}
                  onChange={(e) => handleInputChange('lovableLink', e.target.value)}
                  placeholder="https://lovable.dev/projects/..."
                  className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-500 mb-2">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  value={artifacts.githubLink}
                  onChange={(e) => handleInputChange('githubLink', e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-500 mb-2">
                  Deployed App URL
                </label>
                <input
                  type="url"
                  value={artifacts.deployLink}
                  onChange={(e) => handleInputChange('deployLink', e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>
            </div>
          </section>

          {/* Screenshots Placeholder */}
          <section className="p-6 border border-neutral-200 rounded-xl">
            <h2 className="text-lg font-medium mb-4 text-neutral-900">Screenshots</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-video bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-400 text-sm">
                Builder Page Screenshot
              </div>
              <div className="aspect-video bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-400 text-sm">
                Preview Page Screenshot
              </div>
            </div>
          </section>

          {/* Submit */}
          <section className="p-6 border border-neutral-200 rounded-xl">
            <h2 className="text-lg font-medium mb-4 text-neutral-900">Submit Project</h2>
            <p className="text-sm text-neutral-500 mb-4">
              Copy your submission details to share with your mentor or save for your records.
            </p>
            <button
              onClick={handleCopySubmission}
              className="w-full py-4 bg-neutral-900 text-white font-medium rounded-lg hover:bg-neutral-700 transition-colors"
            >
              Copy Final Submission
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
