# Put michaelracer.com on GitHub Pages (free)

Official reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## 1. Create the repository and publish
1. Sign in at github.com (create a free account if needed).
2. New repository → name it e.g. `michaelracer.com` → **Public** (Pages is free for public repos) → Create.
3. Upload all the site files (drag-and-drop "uploading an existing file" works), commit to `main`.
4. Repo **Settings → Pages** → Source: **Deploy from a branch** → Branch `main`, folder `/ (root)` → Save.
5. Wait 1–2 minutes; the site appears at `https://<username>.github.io/<repo>/`.

## 2. (Recommended) Verify the domain with GitHub
Profile picture → **Settings → Pages → Add a domain** → enter `michaelracer.com`. GitHub shows a TXT record (`_github-pages-challenge-<username>`). Add it in GoDaddy (step 3, type TXT), then click Verify. This prevents anyone else from claiming your domain on Pages.

## 3. GoDaddy DNS
GoDaddy → **My Products** → next to michaelracer.com click **DNS** (Manage DNS).

**First, remove what conflicts:**
- Delete any existing **A** record with Name `@` (often "Parked" or "WebsiteBuilder").
- Delete the existing **CNAME** for `www` (usually points to `@`), so you can replace it.
- If **Forwarding** is set for the domain, turn it off.

**Add four A records** (Name `@`, TTL default / 1 hour):

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

**Optional IPv6 (AAAA, Name `@`):** 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153

**Add the www CNAME:**

| Type | Name | Value |
|---|---|---|
| CNAME | www | `<your-github-username>.github.io` |

Leave MX/TXT records for email alone.

## 4. Connect the domain in the repo
- The repo already contains a `CNAME` file with `michaelracer.com`.
- Repo **Settings → Pages → Custom domain** → `michaelracer.com` → Save. GitHub runs a DNS check (can take a few minutes to 24 hours after DNS changes).
- `www.michaelracer.com` will redirect to `michaelracer.com` automatically.

## 5. Turn on HTTPS
Once the DNS check is green (the certificate can take up to ~an hour), tick **Enforce HTTPS** on the same Pages settings screen. If it's greyed out, wait and refresh.

## Checking it worked
- Run `nslookup michaelracer.com` — should return the four 185.199.x.153 addresses.
- Visit https://michaelracer.com and https://www.michaelracer.com.
