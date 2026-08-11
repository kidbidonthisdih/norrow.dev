# NORROW.DEV

A modern full-stack application built with React + Vite, featuring AI-powered tools, comprehensive dashboard, and authentication.

## Tech Stack

- **Frontend**: React 19 + Vite + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Hosting**: Vercel
- **DNS**: Cloudflare
- **Auth**: Supabase
- **Database**: PostgreSQL (Supabase)
- **ORM**: Drizzle
- **Payments**: Stripe
- **Email**: Resend
- **Analytics**: PostHog
- **Storage**: Supabase Storage
- **Icons**: Lucide React
- **AI**: OpenAI (GPT-4)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd norrow-dev
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
```

4. Configure your environment variables in `.env`:
```env
# Supabase
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
DATABASE_URL=your_supabase_database_connection_string

# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
VITE_STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
VITE_STRIPE_STARTER_PRICE_ID=your_starter_price_id
VITE_STRIPE_PRO_PRICE_ID=your_pro_price_id
VITE_STRIPE_ENTERPRISE_PRICE_ID=your_enterprise_price_id

# Resend
VITE_RESEND_API_KEY=your_resend_api_key
RESEND_API_KEY=your_resend_api_key

# PostHog
VITE_POSTHOG_KEY=your_posthog_key
VITE_POSTHOG_HOST=your_posthog_host

# AI
VITE_OPENAI_API_KEY=your_openai_api_key
OPENAI_API_KEY=your_openai_api_key
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

### Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── DashboardShell.tsx
│   ├── AIChat.tsx
│   └── ...
├── lib/                # Utility libraries
│   ├── supabase/       # Supabase client
│   ├── db/             # Drizzle ORM schema
│   ├── stripe/         # Stripe client
│   ├── email/          # Resend email client
│   ├── analytics/      # PostHog analytics
│   └── ai/             # OpenAI integration
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard pages
│   └── ...
└── App.tsx             # Main app component
```

## Features

- 🔐 **Authentication**: Email/password and OAuth (Google, GitHub)
- 📊 **Dashboard**: Comprehensive dashboard with projects, billing, settings
- 🤖 **AI Integration**: GPT-4 powered chat and code assistance
- 💳 **Payments**: Stripe integration for subscriptions
- 📧 **Email**: Resend for transactional emails
- 📈 **Analytics**: PostHog for user analytics
- 🎨 **UI**: Modern dark theme with shadcn/ui components

## Database Setup

Set up your database with Drizzle:

```bash
# Generate migration
npx drizzle-kit generate

# Run migration
npx drizzle-kit migrate
```

## Deployment

### Vercel

1. Connect your repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy

### Environment Variables

Make sure to set all required environment variables in your deployment platform.

## License

MIT
