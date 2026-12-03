# Portfolio hosting

The portfolio is publicly hosted with Sites:

https://mohamed-insan-portfolio.leapingcliff64.chatgpt.site

The first production deployment succeeded on December 3, 2026. The production build includes Mohamed's portrait and CV. Only the production output is served; the reverse engineering evidence is not in the deployment archive.

## Name.com domain setup

Both `mohamedinsan.dev` and `www.mohamedinsan.dev` are registered with the host and are pending DNS validation. The exact host-issued values are below.

In Name.com, open the domain's DNS Records screen. For apex records, leave Host blank. Other Host values below are relative to `mohamedinsan.dev`.

| Type | Host | Answer |
| --- | --- | --- |
| A | (leave blank) | 162.159.143.30 |
| A | (leave blank) | 172.66.3.26 |
| CNAME | www | custom-domains.chatgpt.site. |
| TXT | _openai-site-verification | openai-site-verification=SBANjOE2Pg3cRf7wUcbyXO4I2Cw1qiSBk6ifbUBgd7M |
| TXT | _cf-custom-hostname | 25640f56-f8b3-468b-9ca2-76c3ef7b1e97 |
| TXT | _openai-site-verification.www | openai-site-verification=rhbHKgIiG2rc7aR-oYiS2Qh4OgtCzOrvaFkTsY_Bo2A |
| TXT | _cf-custom-hostname.www | e6ba8f30-103e-451b-bffc-7e8b8aa95e4f |

Replace the current apex parking A record (`91.195.240.94`) with the two hosting A records. Resolve any conflicting apex A/AAAA or www A/AAAA/CNAME records before routing traffic to the new host. Preserve email and other unrelated records.

After saving DNS, refresh both custom domain statuses in Sites to check domain ownership and HTTPS certificate provisioning. The custom URLs are ready only when routing and SSL are active.

Official DNS help: https://www.name.com/support/articles/206127137-adding-dns-records-and-templates

## Deployment source

The Site identity is saved in `.openai/hosting.json`. Exact deployment and domain IDs are saved in `.openai/deployment.json`.

The isolated Git checkout used for publication is `tmp/hosting/.sites-checkout`. The main editable portfolio remains in the workspace root. Future edits must be copied into the publication checkout, built there, and synchronized through the Sites workflow before publishing a new version. Never create a replacement Site for this portfolio.
