# Security Policy

## Supported Versions

This portfolio (`v3.0.0`) is deployed continuously from the active production build on Vercel (`https://vara-s-portfolio.vercel.app/`). Security fixes are applied directly to the latest `main` branch and live production deployment.

| Version                       | Supported          |
| ----------------------------- | ------------------ |
| `3.0.x` (`main` / Production) | :white_check_mark: |
| `< 3.0.0`                     | :x:                |

---

## Security Architecture & Hardening

- **Static Client Architecture:** Built as a client-side React + TypeScript + Vite application with no custom backend database or user credential storage in this repository.
- **HTTP Security Headers ([vercel.json](vercel.json)):** Enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `X-XSS-Protection: 1; mode=block`, `Referrer-Policy: strict-origin-when-cross-origin`, and restrictive `Permissions-Policy` (`camera=(), microphone=(), geolocation=()`).
- **Source & Secret Hygiene:** Local environment files (`.env*`) and build artifacts are excluded via `.gitignore` and `.vercelignore`, and production Vite builds omit public source maps.
- **Third-Party Integrations:** Contact form submissions are handled through Formspree; external embeds and links open with `rel="noopener noreferrer"`.

---

## Reporting a Vulnerability

If you discover a security issue in this repository or on the live portfolio (`https://vara-s-portfolio.vercel.app/`), please report it responsibly—**do not** open a public GitHub issue with exploit details.

### Where to Report

- **Email:** [durgavaraprasadpappuri13@gmail.com](mailto:durgavaraprasadpappuri13@gmail.com) (use a clear subject line such as `[SECURITY] Brief Summary`)
- **GitHub Private Reporting:** Use the repository's **Security → Advisories → Report a vulnerability** tab (`https://github.com/VARA4u-tech/Vara-s--Portfolio/security`) if enabled.

### What to Include

- A clear description of the vulnerability and potential impact
- Step-by-step reproduction instructions, URL/component path, or proof-of-concept
- Any suggested fix or mitigation (optional)

### Response & Disclosure Timeline

- **Acknowledgment:** Within **48–72 hours** of receiving your report
- **Assessment & Updates:** Initial triage within **5 business days**, with regular status updates until resolved
- **Resolution:** Confirmed valid issues are patched promptly and redeployed to production
- **Coordinated Disclosure:** Please allow reasonable time to deploy a fix before disclosing any details publicly

### Out of Scope

- Automated vulnerability scanner noise without a demonstrated exploit or impact
- Denial-of-Service (DoS/DDoS) or volumetric traffic testing against Vercel or third-party providers (Formspree, Cloudinary, GitHub API)
- Social engineering, phishing, or spam through the contact form
