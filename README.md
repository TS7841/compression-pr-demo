# Compression PR Demo

This demo shows enabling HTTP compression (gzip/Brotli via the compression middleware) for an Express app. In production, run:

    NODE_ENV=production npm start

or on Windows PowerShell:

    $env:NODE_ENV = "production"; npm start

The change is intentionally minimal to demonstrate a high-impact, low-effort improvement: enabling compression for text responses.
