import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import DocsLayout from '../components/layout/DocsLayout';
import { docsContent } from '../content/docs';

const Docs: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // If no slug is provided, redirect to introduction
  if (!slug) {
    return <Navigate to="/docs/introduction" replace />;
  }

  const content = docsContent[slug];

  // Handle 404 for docs
  if (!content) {
    return (
      <DocsLayout>
        <div className="prose prose-invert prose-zinc max-w-none">
          <h1>404 - Document Not Found</h1>
          <p>The documentation page you are looking for does not exist.</p>
        </div>
      </DocsLayout>
    );
  }

  return (
    <DocsLayout>
      <div className="prose prose-invert prose-zinc max-w-none prose-pre:border prose-pre:border-white/10 prose-pre:bg-black">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </DocsLayout>
  );
};

export default Docs;
