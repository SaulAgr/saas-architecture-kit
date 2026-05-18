export const docsContent: Record<string, string> = {
  introduction: `
# Introduction to SaaS Kit

Welcome to the premium boilerplate for modern SaaS applications. 
This kit is designed to help you build faster and scale infinitely.

## What's included?

- **React 18+ & Vite**: Lightning-fast development experience.
- **Tailwind CSS v4**: Utility-first styling with the new JIT compiler.
- **Supabase**: Fully typed backend-as-a-service for Authentication and Database.
- **TypeScript**: Strict mode enabled for bulletproof code.

## Quick Start

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

You are now ready to start building your next big idea!
  `,
  authentication: `
# Authentication

We use **Supabase Auth** for secure, easy-to-implement authentication.

## Supported Providers

By default, we support Email & Password login. You can easily enable OAuth providers (Google, GitHub, Apple) from your Supabase dashboard.

### Example: Sign In

Here is a snippet showing how we handle sign-ins:

\`\`\`tsx
import { supabase } from '../lib/supabase';

const handleLogin = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data.session;
};
\`\`\`

The \`ProtectedRoute\` component automatically redirects unauthenticated users to the \`/login\` page.
  `,
  api: `
# API Reference

This section outlines how to interact with the database using the heavily typed Supabase client.

## Fetching Profiles

All tables are typed via \`src/types/database.ts\`. This gives you full autocompletion for your queries.

\`\`\`tsx
import { supabase } from '../lib/supabase';

const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) console.error(error);
  return data;
};
\`\`\`

## Edge Functions

We recommend using Supabase Edge Functions for handling server-side logic like Stripe webhooks or background jobs.
  `
};
