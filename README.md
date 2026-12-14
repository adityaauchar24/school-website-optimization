# School Website Optimization — Full-Stack Demo

A React + Vite + TypeScript + Tailwind frontend with an Express + Prisma + SQLite backend, built for a web development internship assignment. **Not affiliated with any real school.**

## Structure

- `frontend/` — React SPA (Vite, TypeScript, Tailwind)
- `backend/` — Express API (TypeScript, Prisma, SQLite dev / PostgreSQL prod)
- `Ecole_Globale_SEO_Performance_Audit.md` — audit report deliverable

## Quick Start

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init 
npm run dev          # http://localhost:4000