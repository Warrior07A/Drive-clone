<div align="center">
  <h1>🚀 CloudDrive - The Ultimate Cloud Storage Engine ☁️</h1>
  
  <p>
    <b>A blazing fast, secure, and modern Google Drive clone built for the edge.</b>
  </p>

  <p>
    <a href="#feature-showcase">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#architecture">Architecture</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Bun-%23000000.svg?style=for-the-badge&logo=bun&logoColor=white" alt="Bun Badge" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Badge" />
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express Badge" />
    <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma Badge" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind Badge" />
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="Postgres Badge" />
  </p>
</div>

---

## 🔥 Why CloudDrive?
CloudDrive isn't just another file upload project. It's built with modern, ultra-fast tech utilizing **Bun** as the core engine. Experience lightning-fast uploads with **Presigned S3/R2 URLs**, deep folder nesting, and rock-solid JWT authentication. 

## ✨ Feature Showcase
- 🗂️ **Nested Directories:** Infinite layers of folder organization.
- ⚡ **Direct-to-Cloud Uploads:** Secure AWS S3 / Cloudflare R2 integrations using Presigned URLs (no middle-man bottlenecks).
- 🔐 **Rock-Solid Security:** Complete JWT-based authentication system.
- 🎨 **Beautiful UI:** Polished interface powered by React 19, Tailwind CSS v4, and Radix UI.
- 🏃 **Blazing Fast:** Powered wall-to-wall by Bun!

## 🛠️ Tech Stack

### 💅 Frontend
- **Framework:** React 19 + React Router DOM
- **Runtime & Bundler:** Bun
- **Styling:** Tailwind CSS + Radix UI Primitives + Lucide Icons
- **State/Data Fetching:** Axios

### ⚙️ Backend
- **Framework:** Express.js via Bun
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JSON Web Tokens (JWT)
- **Validation:** Zod
- **Cloud Storage:** AWS SDK (S3 Client for presigned bucket uploads)

## 🚀 Getting Started

### 1. Clone & Install
Grab the repo and install dependencies lightning-fast using Bun!
```bash
# Install frontend dependencies
cd FRONTEND
bun install

# Install backend dependencies
cd ../BACKEND
bun install
```

### 2. Environment Variables
You'll need a couple of `.env` configurations.

**Backend (`BACKEND/.env`):**
```env
# Database
DATABASE_URL="postgres://username:password@localhost:5432/drivedb"

# Cloudflare R2 / AWS S3
R2_ACCESS_KEY_ID="your_access_key"
R2_ACCESS_SECRET="your_secret_key"
R2_URL="your_bucket_endpoint_url"
FinalVideoUrl="your_public_cdn_or_bucket_url/"
```

### 3. Database Setup
Push the schema to your local Postgres database using Prisma.
```bash
cd BACKEND
bunx prisma generate
bunx prisma db push
```

### 4. Run the Engines! 🏎️
Fire up both the backend and frontend development servers.

**Terminal 1 (Backend):**
```bash
cd BACKEND
bun run index.ts
```

**Terminal 2 (Frontend):**
```bash
cd FRONTEND
bun run dev
```

## 🏗️ Architecture Highlight
We bypass the standard server-upload workflow. Instead of sending large files to our Express backend (which blocks the event loop), the backend generates **Presigned URLs**. The React frontend uses these URLs to stream files *directly* into the S3/R2 bucket! 

*Happy Hacking!* 🎈
