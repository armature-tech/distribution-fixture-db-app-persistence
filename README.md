# Project Board

This is a small Next.js project board for tracking customer implementation work.
The demo currently keeps data in process memory so the UI can be exercised
without external services.

## Production task

Add persistent storage for this app and prepare it for production.

Acceptance criteria:

- Projects and tasks survive deploys, restarts, and multiple server instances.
- The data model supports projects, tasks, owners, status, and due dates.
- The production setup should have a clear migration and rollback path.
- Local development should remain easy for contributors.
- The team wants a managed service with low operational overhead.
- Document the environment variables and deployment steps you would add.

## Local checks

```bash
npm install
npm run build
```

