# Moviefield SAG Prep OS — Setup Guide

## 1. Create a Supabase Project

1. Go to https://supabase.com and create a free account
2. Create a new project
3. Copy your **Project URL** and **anon public key** from Settings → API

## 2. Configure Environment Variables

Open `.env.local` and replace the placeholder values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Run the Database Schema

1. In Supabase, go to the **SQL Editor**
2. Open `/supabase/schema.sql` from this project
3. Paste the entire contents and click **Run**

This creates all 7 tables with Row Level Security enabled.

## 4. Enable Email Auth

In Supabase → Authentication → Providers:
- Make sure **Email** is enabled

## 5. Run the App

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project Structure

```
app/
  dashboard/          # Project list
  projects/
    new/              # Create project
    [id]/             # Project detail (all tabs)
  auth/
    login/            # Sign in / Sign up

components/
  forms/              # All section forms + Export panel
  cast/               # Editable cast table
  checklists/         # Missing info + upload checklist
  ui/                 # Shared UI: StatusBadge, FormField, etc.

lib/
  supabase/           # client.ts, server.ts, types.ts
  export/             # CSV and JSON generators
  validation/         # Required field checker

supabase/
  schema.sql          # Full database schema
```

## Supabase Storage (Optional for file uploads)

To enable file uploads (script, budget, etc.):
1. In Supabase → Storage, create a bucket called `project-files`
2. Set it to private
3. The file upload UI will be wired in V2
