# Deploy the portfolio on Vercel

Repository: https://github.com/insan07/portfolio

Domain: `mohamedinsan.dev`, registered with Name.com.

The project includes `vercel.json` for Vite builds and React Router deep links. The production output is `dist`. No environment variables are required by the current application. `.vercelignore` excludes local reference artifacts, build output and working files from CLI uploads.

## Deploy through GitHub

1. Sign in at https://vercel.com using your GitHub account.
2. Choose **Add New → Project** and import `insan07/portfolio`.
3. Confirm these settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | `./` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Production Branch | `main` |

4. Click **Deploy**. Wait for a successful deployment and open the returned `vercel.app` URL.
5. Open the project's **Settings → Domains**. Add `mohamedinsan.dev` and `www.mohamedinsan.dev`; choose one as the primary domain and redirect the other to it.
6. Copy the exact A/CNAME and any verification TXT records shown by Vercel. DNS targets can be specific to the project; do not use guessed targets.
7. In Name.com, open **My Domains → mohamedinsan.dev → DNS Records**. Update the apex A record and the `www` CNAME using Vercel's values. In Name.com, leave Host blank for the apex and use `www` for the subdomain. Preserve unrelated email records.
8. Return to Vercel and check that both domains have valid configuration and an HTTPS certificate.

Once the GitHub project is connected, pushes to `main` trigger new production deployments.

## Deploy through the local CLI

From `F:\projects\Portfolio`:

```powershell
vercel login
vercel --prod
```

Sign in when prompted, select the intended account, and link or create the portfolio project. For automatic GitHub deployments, connect `insan07/portfolio` in the Vercel project's Git settings.

## Migration from the previous host

An earlier copy is hosted at https://mohamed-insan-portfolio.leapingcliff64.chatgpt.site.

The previous host's A records (`162.159.143.30` and `172.66.3.26`), `custom-domains.chatgpt.site` CNAME, and OpenAI/Cloudflare TXT validation records belong to that deployment. Use the new Vercel project's DNS instructions when switching the domain. The previous deployment remains available until you choose to retire it.

Official documentation:

- https://vercel.com/docs/frameworks/frontend/vite
- https://vercel.com/docs/deployments/git
- https://vercel.com/docs/domains/set-up-custom-domain
- https://www.name.com/support/articles/206127137-adding-dns-records-and-templates
