# CMS Platform

A Next.js 16 CMS platform for managing authors, publishers, editorial journals, and articles with separate public-user and admin flows.

## Overview

This application supports:

1. `AUTHOR` users who can create and manage articles
2. `PUBLISHER` users who can create journals and publish journal-related content
3. `ADMIN` users stored in a separate table with elevated control over the system
 
The platform includes:

1. credentials auth
2. Google auth through NextAuth
3. password reset flow
4. token-based protected API access
5. journal review workflow
6. article publish/reject workflow

## Core Roles

### Public Users

Public users are stored in the `User` table and use the `PublicUserRole` enum:

1. `AUTHOR`
2. `PUBLISHER`

### Admin Users

Admins are stored separately in the `Admin` table. They are treated as a separate entity from public users and can review or manage all CMS entities.

## Content Workflow

### Journals

Journals are created by publishers or admins and include review states:

1. `PENDING`
2. `VERIFIED`
3. `REJECTED`

Only admins can verify or reject journals.

### Articles

Articles can include:

1. title
2. content
3. optional tags
4. optional document metadata for `pdf` and `docx`

Article review states:

1. `PENDING`
2. `PUBLISHED`
3. `REJECTED`

Only admins can publish or reject articles.

## Tech Stack

1. Next.js 16
2. React 19
3. Prisma
4. PostgreSQL
5. NextAuth
6. Tailwind-based UI

## Project Structure

Important paths:

1. [prisma/schema.prisma](d:\Freelancing\r_d\prisma\schema.prisma)
2. [API docs](d:\Freelancing\r_d\docs\api-docs.md)
3. [NextAuth config](d:\Freelancing\r_d\src\utils\auth.ts)
4. [Token helpers](d:\Freelancing\r_d\src\utils\authToken.ts)
5. [Protected route middleware](d:\Freelancing\r_d\middleware.ts)

## Authentication

### Supported Flows

1. email/password registration
2. email/password login
3. Google login/register via NextAuth
4. magic link/email provider flow
5. password reset

### Token Usage

The app supports protected access with:

1. `Authorization: Bearer <token>`
2. `auth_token` cookie
3. NextAuth session cookie

The token is returned from:

1. `POST /api/register`
2. `POST /api/auth/login`

There is also a verification endpoint:

1. `GET /api/auth/verify-user`

### Protected Frontend Routes

The middleware currently protects:

1. `/dashboard`
2. `/dashboard/*`

## API Summary

Main route groups:

1. `/api/register`
2. `/api/auth/login`
3. `/api/auth/[...nextauth]`
4. `/api/auth/verify-user`
5. `/api/authors`
6. `/api/publishers`
7. `/api/admins`
8. `/api/journals`
9. `/api/articles`
10. `/api/forgot-password/*`

Full endpoint documentation lives in [api-docs.md](d:\Freelancing\r_d\docs\api-docs.md).

## Getting Started

### Prerequisites

1. Node.js 20+
2. PostgreSQL database
3. npm

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file and configure the values your app needs. At minimum, you will typically need:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/db_name
SECRET=your_secret
NEXTAUTH_SECRET=your_nextauth_secret
SITE_URL=http://localhost:3000

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your_email_user
EMAIL_SERVER_PASSWORD=your_email_password
EMAIL_FROM=noreply@example.com
```

### Prisma

Generate Prisma client:

```bash
npx prisma generate
```

Create and apply a migration:

```bash
npx prisma migrate dev
```

### Run Development Server

```bash
npm run dev
```

App URL:

`http://localhost:3000`

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Database Models

Main Prisma models:

1. `User`
2. `Admin`
3. `Journal`
4. `Article`
5. `Account`
6. `Session`
7. `VerificationToken`
8. `AdminSession`

## Example Auth Responses

### Register Response

```json
{
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "Demo User",
      "email": "demo@example.com",
      "role": "AUTHOR"
    }
  },
  "message": "User created successfully",
  "status": 201
}
```

### Login Response

```json
{
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "Demo User",
      "email": "demo@example.com",
      "role": "AUTHOR"
    }
  },
  "message": "Login successful",
  "status": 200
}
```

## Notes

1. Public unauthenticated users can only see verified journals and published articles
2. Admin is currently modeled as a separate entity/table
3. Google auth creates new public users with default role `AUTHOR`
4. Admin API access currently uses `x-admin-id`


