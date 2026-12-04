# Standalone EMINENT LOG Template

## Goal
Prepare the current LMS website as a self-contained template that can be installed and deployed without the seller's backend, accounts, payment provider, credentials, or project identifiers.

## Work
- Keep the public-facing site pages and make course/category browsing read editable local sample content; keep search, filters, navigation, and course detail links functional.
- Remove sign-in, student/admin dashboards, protected lesson playback, payment/premium checkout, webhook, and backend/database integrations, plus their schema, setup and dependency files when no longer used.
- Remove Lovable-specific app integration and hide the injected published-site badge through the project setting.
- Remove `.env`; replace `.env.example` with a safe note that the static template requires no environment variables.
- Replace README with practical install, run, build, Vercel/Netlify deployment, editing/customization instructions, and an explicit list of features requiring extra services or implementation.
- Update architecture notes and roadmap to match the template; remove only files made obsolete by this conversion.

## Verification
- Run the existing routing tests, inspect the edited source for remaining credentials, backend URLs, service calls, and Lovable-specific dependencies, and verify key public pages and mobile navigation in the preview.
- Check the preview's latest build log and leave the repository in a clean, documented state; do not claim remote Vercel/Netlify deployment was tested.

## Technical details
- Retain TanStack Start v1, React 19, Tailwind CSS v4, local public assets, and the existing design system.
- Use the currently installed TanStack Start/Nitro Vite stack without the Lovable wrapper; document only deployment commands that the resulting config supports.
