# PROJECT BIBLE: HM Truckers

> [!IMPORTANT]
> This is the single source of truth for all AI-assisted development on the HM Truckers project. Every session MUST start by reading this file before coding.

## Project Metadata
- **Project Name:** HM Truckers Admin & Landing
- **Live URL:** [https://hm-truckers.vercel.app/](https://hm-truckers.vercel.app/)
- **Admin URL:** [https://hm-truckers.vercel.app/admin](https://hm-truckers.vercel.app/admin)
- **Repository:** `https://github.com/coachflowacquisition/HM-TRUCKERS.git`
- **Active Production Source Branch:** `main`
- **Vercel Project ID:** `prj_gMHcceHrzcbwpOrm1Wgy5xLBkUug`

## Shared Backend Architecture & Rule of Absolute Safety
HM Truckers shares the **EXACT SAME** Supabase project and Resend API account as the Coachflow Acquisition project.
> [!CAUTION]
> **CRITICAL RULE:** Do NOT write to, modify, delete, or conflict with any Coachflow tables (e.g., `homepage_content`, `homepage_content_drafts`, `leads`, `profiles`, `settings`, `secret_settings`). Cross-contaminating client data is strictly unacceptable.
> Maintain complete separation using the dedicated tables outlined below.

## Database Schema (Isolated Tables)

### 1. `public.hm_truckers_settings`
Single-row configuration holding global contacts and assets.
- `id` (integer PRIMARY KEY, DEFAULT 1, CHECK constraint `id = 1`)
- `whatsapp_number` (text) - WhatsApp contact number
- `whatsapp_message` (text) - Pre-filled chat message
- `whatsapp_avatar_url` (text) - Public URL of profile photo
- `instagram_url` (text), `facebook_url` (text), `linkedin_url` (text), `youtube_url` (text), `twitter_url` (text) - Social media links
- `hero_bg_desktop` (text) - Hero section desktop background image URL
- `hero_bg_mobile` (text) - Hero section mobile background image URL
- `updated_at` (timestamp with time zone)

### 2. `public.hm_truckers_leads`
Incoming leads from the consultation form.
- `id` (uuid PRIMARY KEY, DEFAULT `gen_random_uuid()`)
- `first_name` (text, not null)
- `last_name` (text, not null)
- `email` (text, not null)
- `phone` (text)
- `message` (text) - Inquiry details
- `status` (text, DEFAULT `'new'`) - Statuses: `'new'`, `'contacted'`, `'qualified'`, `'archived'`
- `created_at` (timestamp with time zone, DEFAULT `now()`)

### 3. Storage bucket assets
- Bucket name: `assets`
- HM Truckers files must be structured under: `/hm-truckers/media/`

### 4. Row Level Security (RLS) Policies
- `hm_truckers_settings`:
  - `SELECT`: Allowed for public read access.
  - `ALL`: Restricted to authenticated admin users.
- `hm_truckers_leads`:
  - `INSERT`: Allowed for anonymous public submissions.
  - `ALL`: Restricted to authenticated admin users.

## Administrative Dashboard Capabilities
The admin dashboard is minimalist and strictly restricted.
- **What it DOES DO**:
  - Authenticates administrators using Supabase Auth (Sign-in / Sign-out).
  - Displays a clean tabular list of leads submitted via the frontend form.
  - Allows updating the status of leads (New, Contacted, Qualified, Archived).
  - Allows deleting leads.
  - Configures the WhatsApp contact widget (phone number, greeting message, avatar profile image).
  - Updates social media URLs (Facebook, Instagram, LinkedIn, YouTube, Twitter).
  - Configures desktop and mobile background images for the Hero Section.
  - Handles image uploads directly to the `/hm-truckers/media/` folder via base64 API.
- **What it DOES NOT DO**:
  - No custom visual page builder or section customizer.
  - No layout rearranging, custom color palette builder, or custom typography scale.

## Verification Checklist
- Run `npm run lint` (`tsc --noEmit`) to verify type safety.
- Run `npm run build` to confirm production build compilation.
- Ensure lead forms submit to `/api/leads` and trigger a Resend notification email stating `"HM Truckers Lead Submission"`.
