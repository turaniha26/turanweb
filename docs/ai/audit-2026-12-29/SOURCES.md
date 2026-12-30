# Sources

Every outside page that was really opened for the audit of 2026-12-29, and what it was used for.

- All 67 pages were opened on 2026-12-29 for the infrastructure report. No address was added from memory.
- "Secondary" marks a page that is not from the maker of the tool.
- What could not be confirmed is listed in § 1.
- The other checks used only this repo, a local build and our own site, `https://preview.turanteam.tr/`.

---

## 1. UNCONFIRMED: no official page says so

| Statement | What it is based on |
|---|---|
| One Dependabot entry for the root folder covers all npm workspaces | Read in Dependabot's own source code |
| GitHub Pages redirects `/team` to `/team/` when only `team/index.html` exists, and serves `team.html` for `/team` when that file exists | Measured with curl on a public test site; the redirect also on a site with its own domain |
| Language links (`hreflang`) must point at the final address | Follows from Google's rules for canonical addresses and sitemaps, but no page says it directly |
| Share cards on X: size, no SVG | X's pages survive only as copies in an archive, from January 2026 |
| AVIF does not work as a share picture | One published test, 2026-05-02 |
| GitHub Pages always lets browsers keep a page for 10 minutes | Measured; no way to change it was found |
| Workflow lockfiles are included in the Free plan | GitHub's announcement says so; the how-to page still names only Enterprise Cloud |

---

## 2. GitHub Actions and Pages

| Page | Used for |
|---|---|
| [checkout releases](https://github.com/actions/checkout/releases) | Versions, breaking changes |
| [setup-node releases](https://github.com/actions/setup-node/releases) | Versions, caching rules |
| [upload-pages-artifact releases](https://github.com/actions/upload-pages-artifact/releases) | Dotfile change |
| [deploy-pages releases](https://github.com/actions/deploy-pages/releases) | Node 24 move |
| [Safer pull_request_target defaults for GitHub Actions checkout (2026-06-18)](https://github.blog/changelog/2026-06-18-safer-pull_request_target-defaults-for-github-actions-checkout/) | Checkout v7 block |
| [Deprecation of Node 20 on GitHub Actions runners (2025-09-19)](https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/) | Dates |
| [Node 20 is no longer available in GitHub Actions (2026-09-24)](https://github.blog/changelog/2026-09-24-node-20-is-no-longer-available-in-github-actions/) | Removal |
| [Runner source v2.339.1](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/Handlers/HandlerFactory.cs) | Old actions run on Node 24 |
| [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) | Permissions, pinning |
| [Workflow syntax for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) | Permissions, concurrency |
| [Workflow dependency lockfiles](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles) | How lockfiles work |
| [Locking action dependencies in a repository's workflows](https://docs.github.com/en/actions/how-tos/secure-your-work/lock-workflow-dependencies) | Commands |
| [GitHub Actions workflow lockfiles are generally available (2026-10-28)](https://github.blog/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/) | Plans covered |
| [gh-actions-lock README](https://github.com/github/gh-actions-lock) | `--no-narrow`, `--verify` |
| [pull_request_target blocked by default December 2 (2026-11-02)](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/) | Default block |
| [Starter workflow](https://github.com/actions/starter-workflows/blob/main/pages/static.yml) | Pages concurrency |
| [Vite static deploy guide](https://vite.dev/guide/static-deploy) | Same action versions, SHA-pinned |
| [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) | CNAME ignored |
| [Changing the visibility of your GitHub Pages site](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site) | Private Pages |
| [Trailing Slash Guide](https://github.com/slorber/trailing-slash-guide) | Slash behaviour |
| [GitHub Pages: The Missing Manual](https://til.simonwillison.net/github/github-pages) | `.html` rule wins over folder redirect |

---

## 3. Dependabot

| Page | Used for |
|---|---|
| [Dependabot options reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference) | Syntax, groups, cooldown |
| [Optimizing the creation of pull requests for Dependabot version updates](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/optimizing-pr-creation-version-updates) | 1–90 days, 3-day default |
| [Dependabot source, file_fetcher.rb](https://github.com/dependabot/dependabot-core/blob/main/npm_and_yarn/lib/dependabot/npm_and_yarn/file_fetcher.rb) | Workspaces |

---

## 4. Google Search

| Page | Used for |
|---|---|
| [How to Specify a Canonical with rel="canonical" and Other Methods (2026-07-10)](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | Canonical rules |
| [To slash or not to slash (2010-04-21)](https://developers.google.com/search/blog/2010/04/to-slash-or-not-to-slash) | Preferred URL returns 200 |
| [Localized Versions of your Pages (2026-09-21)](https://developers.google.com/search/docs/specialty/international/localized-versions) | Hreflang |
| [Build and Submit a Sitemap (2026-12-07)](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) | Sitemap URLs |
| [Sitemaps report](https://support.google.com/webmasters/answer/7451001) | Replace redirect URLs |
| [Page indexing report](https://support.google.com/webmasters/answer/7440203) | Redirecting URLs not indexed |
| [How HTTP Status Codes Affect Google's Crawlers (2026-02-04)](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) | 4xx content ignored |
| [Understand JavaScript SEO Basics (2026-03-04)](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) | Rendering skipped |
| [Block Search Indexing with noindex (2025-12-10)](https://developers.google.com/search/docs/crawling-indexing/block-indexing) | Noindex and robots.txt |
| [Robots.txt Introduction and Guide (2025-12-10)](https://developers.google.com/search/docs/crawling-indexing/robots/intro) | Not a way to hide pages |
| [Define Website Favicon for Search Results (2026-10-27)](https://developers.google.com/search/docs/appearance/favicon-in-search) | Size, formats |

---

## 5. Social images and icons

| Page | Used for |
|---|---|
| [The Open Graph protocol](https://ogp.me/) | Required tags |
| [Images in Link Shares (2026-06-30)](https://developers.facebook.com/documentation/sharing/webmasters/images) | Meta sizes, caching |
| [Make your website shareable on LinkedIn](https://www.linkedin.com/help/linkedin/answer/a521928) | LinkedIn sizes |
| [Link Previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews) | WhatsApp limits |
| [Cards markup (archived 2026-01-16)](https://web.archive.org/web/20260116124848/https://developer.x.com/en/docs/x-for-websites/cards/overview/markup) | X tags, no SVG |
| [Can I safely use AVIF or WebP share images? (secondary)](https://joost.blog/use-avif-webp-share-images/) | AVIF test |
| [Configuring Web Applications](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html) | Apple-touch-icon |
| [Making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) | Manifest icons |
| [How to Favicon in 2026 (secondary)](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs) | Minimal icon set |

---

## 6. React Router and Vite

| Page | Used for |
|---|---|
| [ScrollRestoration](https://reactrouter.com/api/components/ScrollRestoration) | `getKey`, scroll |
| [createBrowserRouter](https://reactrouter.com/api/data-routers/createBrowserRouter) | Router options |
| [Error boundary guide](https://reactrouter.com/how-to/error-boundary) | Root boundary |
| [Server-Side Rendering v6.30.6](https://reactrouter.com/6.30.6/guides/ssr) | Lazy routes before hydration |
| [React Router changelog](https://github.com/remix-run/react-router/blob/main/CHANGELOG.md) | 8.5.1 to 8.5.3 fixes |
| [Building for Production](https://vite.dev/guide/build#load-error-handling) | `vite:preloadError` |
| [Location: reload() method](https://developer.mozilla.org/en-US/docs/Web/API/Location/reload) | Reload acts like Refresh |
| [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) | Reload revalidates |

---

## 7. Accessibility

| Page | Used for |
|---|---|
| [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) | All six criteria |
| [C43: Using CSS scroll-padding to un-obscure content](https://www.w3.org/WAI/WCAG22/Techniques/css/C43) | Sticky bars |
| [H58: Using language attributes to identify changes in the human language](https://www.w3.org/WAI/WCAG22/Techniques/html/H58) | `lang` |
| [H63: Using the scope attribute](https://www.w3.org/WAI/WCAG22/Techniques/html/H63) | Table headers |
| [Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) | Toggle label |

---

## 8. Agent instructions

| Page | Used for |
|---|---|
| [AGENTS.md](https://agents.md/) | Convention, tool list |
| [How Claude remembers your project](https://code.claude.com/docs/en/memory) | Precedence, import, symlink |
| [Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | Codex, 32 KiB |
| [Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) | Copilot |
| [Gemini CLI docs, gemini-md.md](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md) | `context.fileName` |

---

## 9. Themes

| Page | Used for |
|---|---|
| [HTML Standard, meta names](https://html.spec.whatwg.org/multipage/semantics.html) | First match wins, one color-scheme meta |
| [theme-color](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/theme-color) | Browser support |
| [color-scheme CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme) | Per-theme override |
| [Improve dark mode default with color-scheme and a meta tag (2020-04-08)](https://web.dev/articles/color-scheme) | Why use the meta tag |
| [Building a theme switch component (2022-01-19)](https://web.dev/articles/building/a-theme-switch-component) | Inline head script |
