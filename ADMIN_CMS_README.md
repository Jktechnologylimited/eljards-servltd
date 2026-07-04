# Custom Admin CMS (replaces Sanity)

Sanity has been fully removed. Blog content is now managed through a
built-in admin portal instead.

## Access

- URL: `/admin` (redirects to `/admin/login` if not signed in)
- Default login:
  - Username: `admin`
  - Password: `changeme123`

**Change these before deploying**, via environment variables:

```
ADMIN_USERNAME=your-username
ADMIN_PASSWORD_HASH=<bcrypt hash of your password>
ADMIN_JWT_SECRET=<long random string>
```

Generate a password hash with:
```bash
node -e "console.log(require('bcryptjs').hashSync('your-new-password', 10))"
```

## What the admin portal does

- Create, edit, delete, and publish/unpublish blog posts
- Upload a main image and author image per post (stored in `/public/uploads/blog`)
- Write post bodies in Markdown
- Everything Sanity used to do for the blog, in one simple dashboard

## Storage

Posts are stored in a JSON file at `data/posts.json` on the server's
filesystem (no external database or service required).

**Important:** this requires a persistent, writable filesystem. It works
well on a traditional Node host (VM, Docker container, droplet, etc. via
`npm run build && npm start`). It will **not** persist data if deployed to
an ephemeral serverless platform (e.g. Vercel functions), since their
filesystem resets between invocations/deployments. If you deploy there,
either mount a persistent volume and point `CMS_DATA_DIR` at it, or swap
`lib/db.ts` for a hosted database.

## Other content

The homepage, About, Services, Testimonials, and service pages (previously
pulled from Sanity) are now static/hardcoded directly in their components,
per request — edit them directly in the component files to change that
content.
