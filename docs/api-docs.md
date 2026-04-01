# CMS Platform API Docs

Base URL: `http://localhost:3000`

## Response Format

Most auth routes return this JSON shape:

```json
{
  "data": {},
  "message": "Request completed successfully",
  "status": 200
}
```

Some older CMS CRUD routes still return plain JSON payloads or `{ error: "..." }`. If you want, those can be normalized in a follow-up pass.

## Auth

### Auth Methods

Protected API routes can be accessed with either:

1. `Authorization: Bearer <token>`
2. `auth_token` cookie
3. NextAuth session cookie

Admin-only routes currently also support:

1. `x-admin-id: <adminId>`

### Token Sources

You receive an auth token from:

1. `POST /api/register`
2. `POST /api/auth/login`
3. NextAuth session as `session.accessToken`

### Verify Current User

`GET /api/auth/verify-user`

Headers:

```http
Authorization: Bearer <token>
```

Success response:

```json
{
  "data": {
    "type": "USER",
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "name": "Demo User",
      "role": "AUTHOR"
    }
  },
  "message": "User verified successfully",
  "status": 200
}
```

## Public User Roles

Available roles:

1. `AUTHOR`
2. `PUBLISHER`

## Status Enums

### Journal Review Status

1. `PENDING`
2. `VERIFIED`
3. `REJECTED`

### Article Review Status

1. `PENDING`
2. `PUBLISHED`
3. `REJECTED`

## Authentication Endpoints

### Register Public User

`POST /api/register`

Request body:

```json
{
  "name": "Demo Author",
  "email": "author@example.com",
  "password": "Password@123",
  "role": "AUTHOR"
}
```

Response:

```json
{
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "Demo Author",
      "email": "author@example.com",
      "role": "AUTHOR"
    }
  },
  "message": "User created successfully",
  "status": 201
}
```

### Login

`POST /api/auth/login`

Request body:

```json
{
  "email": "author@example.com",
  "password": "Password@123"
}
```

Response:

```json
{
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "Demo Author",
      "email": "author@example.com",
      "role": "AUTHOR"
    }
  },
  "message": "Login successful",
  "status": 200
}
```

### Google Login/Register

Handled by NextAuth:

`GET /api/auth/signin/google`

Or from the frontend with:

```ts
signIn("google", { callbackUrl: "/" })
```

Behavior:

1. Existing Google user logs in
2. New Google user is created automatically
3. Default role for new Google users is `AUTHOR`
4. Session contains `accessToken`, `user.id`, and `user.role`

## Password Reset Endpoints

### Request Reset Email

`POST /api/forgot-password/reset`

Body:

```json
{
  "email": "author@example.com"
}
```

### Verify Reset Token

`POST /api/forgot-password/verify-token`

Body:

```json
{
  "token": "reset_token"
}
```

### Update Password

`POST /api/forgot-password/update`

Body:

```json
{
  "email": "author@example.com",
  "password": "NewPassword@123"
}
```

## Author Endpoints

### List Authors

`GET /api/authors`

Auth required: yes

### Create Author

`POST /api/authors`

Body:

```json
{
  "name": "Author Name",
  "email": "author2@example.com",
  "password": "Password@123"
}
```

### Get Author

`GET /api/authors/:id`

Auth required: yes

### Update Author

`PATCH /api/authors/:id`

Body example:

```json
{
  "name": "Updated Author",
  "image": "https://example.com/avatar.png"
}
```

### Delete Author

`DELETE /api/authors/:id`

## Publisher Endpoints

### List Publishers

`GET /api/publishers`

Auth required: yes

### Create Publisher

`POST /api/publishers`

Body:

```json
{
  "name": "Publisher Name",
  "email": "publisher@example.com",
  "password": "Password@123"
}
```

### Get Publisher

`GET /api/publishers/:id`

### Update Publisher

`PATCH /api/publishers/:id`

### Delete Publisher

`DELETE /api/publishers/:id`

## Admin Endpoints

Admin routes currently use `x-admin-id`.

### Create Admin

`POST /api/admins`

Body:

```json
{
  "name": "Super Admin",
  "email": "admin@example.com",
  "password": "Password@123"
}
```

### List Admins

`GET /api/admins`

Headers:

```http
x-admin-id: admin_id
```

### Get Admin

`GET /api/admins/:id`

### Update Admin

`PATCH /api/admins/:id`

### Delete Admin

`DELETE /api/admins/:id`

## Journal Endpoints

### List Journals

`GET /api/journals`

Query params:

1. `status`
2. `publisherId`

Examples:

`GET /api/journals?status=VERIFIED`

### Create Journal

`POST /api/journals`

Publisher body:

```json
{
  "title": "International Editorial Review",
  "description": "Quarterly editorial journal."
}
```

Admin body:

```json
{
  "title": "Admin Journal",
  "description": "Created by admin",
  "publisherId": "publisher_id",
  "reviewStatus": "VERIFIED"
}
```

Rules:

1. Publisher can create journals
2. Admin can create journals for any publisher
3. Publisher edits reset review status to `PENDING`
4. Only admin can set `VERIFIED` or `REJECTED`

### Get Journal

`GET /api/journals/:id`

### Update Journal

`PATCH /api/journals/:id`

### Delete Journal

`DELETE /api/journals/:id`

## Article Endpoints

### List Articles

`GET /api/articles`

Query params:

1. `status`
2. `journalId`
3. `creatorId`
4. `tag`

Examples:

`GET /api/articles?status=PUBLISHED`

`GET /api/articles?tag=research`

### Create Article

`POST /api/articles`

Body:

```json
{
  "title": "AI in Academic Publishing",
  "content": "Article body",
  "journalId": "journal_id",
  "tags": ["ai", "research"],
  "documentUrl": "https://example.com/files/paper.pdf",
  "documentName": "paper.pdf",
  "documentType": "pdf"
}
```

Admin body example:

```json
{
  "title": "Admin Published Article",
  "content": "Created by admin",
  "creatorId": "user_id",
  "journalId": "journal_id",
  "reviewStatus": "PUBLISHED"
}
```

Rules:

1. `tags` is optional
2. document fields are optional
3. allowed document types: `pdf`, `docx`, `application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
4. non-admin edits reset article status to `PENDING`
5. only admin can set `PUBLISHED` or `REJECTED`

### Get Article

`GET /api/articles/:id`

### Update Article

`PATCH /api/articles/:id`

### Delete Article

`DELETE /api/articles/:id`

## Protected Frontend Route

The middleware currently protects:

1. `/dashboard`
2. `/dashboard/*`

Access is allowed when either:

1. `auth_token` is valid
2. NextAuth session token is valid

## Recommended Request Headers

### Bearer Token

```http
Authorization: Bearer your_jwt_token
Content-Type: application/json
```

### Admin Access

```http
x-admin-id: your_admin_id
Content-Type: application/json
```

## Notes

1. Public unauthenticated users can only see verified journals and published articles
2. Admin is currently implemented as a separate entity/table
3. Google auth is enabled through NextAuth
4. Newly registered Google users default to `AUTHOR`
