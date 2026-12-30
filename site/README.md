# Site

This folder is the source of Simone Rigoni's personal professional site. It is a Jekyll site with one stylesheet, no framework and no external requests (system fonts, no CDN, no trackers). The only JavaScript is a tiny script for the mobile menu; the site works without it. Jekyll builds the pages: the shared `<head>`, header with navigation, and footer live in `_includes/`, and `_layouts/default.html` puts them together, so a change to the header, nav or footer is made in one file.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home (`/`) | `index.html` | Hero, key figures, current engagement at NuvemRx, skills, latest writing (the three newest posts), contact call to action |
| About (`/about/`) | `about/index.html` | Background, photo, education, publications, certifications, languages |
| Experience (`/experience/`) | `experience/index.html` | Work history: NuvemRx, Fastweb, Aptos, Firmwave |
| Services (`/services/`) | `services/index.html` | Implementation, consulting and tutoring cards, the "Where I fit" section with a DIKW pyramid drawn in HTML/CSS, how to get started |
| Blog (`/blog/`) | `blog/index.html` | Cards for the eight on-site articles, then "More on Medium and Blogspot" with articles that are not on this site yet |
| Contact (`/contact/`) | `contact/index.html` | "Email me" and "Book a call" buttons, availability, profiles split into Professional (including Calendly) and Social |
| Privacy Policy (`/privacy-policy/`) | `privacy-policy/index.html` | Privacy policy for Simone's Android games |
| Terms of Service (`/terms-of-service/`) | `terms-of-service/index.html` | Terms of service for Simone's Android games |

## Structure

```
site/
├── _config.yml                Jekyll settings: baseurl, theme: null, files excluded from the build
├── _layouts/
│   └── default.html           page skeleton: head + body (skip link, header, <main>content</main>, footer)
├── _includes/
│   ├── head.html              shared <head>: title, meta, canonical, OG, Twitter, stylesheet, JSON-LD
│   ├── header.html            site header and primary navigation (marks the active item via page.url)
│   ├── footer.html            site footer (Pages and Elsewhere columns), plus the nav.js script tag
│   ├── jsonld/                JSON-LD blocks: home.html, blog.html, blog-<post-slug>.html
│   └── article_meta/          article:* meta tags of each blog post
├── index.html                 home
├── about/index.html
├── experience/index.html
├── services/index.html
├── contact/index.html
├── blog/
│   ├── index.html             on-site articles, then "More on Medium and Blogspot"
│   ├── <post-slug>/index.html one folder per on-site article
│   └── img/                   article images, named <post-slug>-N (N = order in the Medium article)
├── css/styles.css             one shared stylesheet, light and dark (prefers-color-scheme)
├── js/nav.js                  mobile menu toggle only
├── img/photo.webp             portrait photo on the about page
├── favicon.svg                SVG monogram
├── og-image.png               1200x630 social preview image
├── sitemap.xml                static, lists every page
├── robots.txt                 static, points to the sitemap
├── Gemfile                    github-pages gem (Jekyll 3.10, the version GitHub Pages uses)
├── Gemfile.lock
└── .gitignore                 ignores _site/ and Jekyll caches
```

Every page starts with YAML front matter: `layout: default`, `title`, `description`, `canonical`, and where needed `og_type` (blog posts: `article`), `jsonld` (the JSON-LD include to use) and `article_meta` (the article meta include of a blog post). The page file itself only contains what is inside `<main>`.

Every page lives in its own folder (`about/index.html`, and so on) so the URLs are clean (`/about/`, `/blog/hello-world-from-dbt/`). Internal links and assets are written as `{{ '/about/' | relative_url }}`, so Jekyll adds the `baseurl`: `/my_website` in the local preview, from `_config.yml`, and on GitHub Pages the base path set by the deploy (see Deployment). Only the SEO tags (canonical, Open Graph, JSON-LD, sitemap, robots) use absolute `https://www.simonerigoni.net/...` URLs.

### Editing the header, navigation and footer

- Header and navigation: `_includes/header.html`. Add, remove or rename a nav item there; it changes on every page. The active item is marked from `page.url`: the matching item gets `aria-current="page"`, and on blog posts the Blog item gets `class="is-section"`.
- Footer: `_includes/footer.html` (it also loads `js/nav.js`).
- Shared `<head>`: `_includes/head.html`. Per-page values come from the front matter. To change a page's title or description, edit its front matter, not the include.
- JSON-LD: `_includes/jsonld/`. Article meta tags of a post: `_includes/article_meta/`.

The dbt article contains dbt/Jinja code such as `{{ ref('bronze_orders') }}` and `{% if is_incremental() %}`. Those code blocks are wrapped in `{% raw %}` … `{% endraw %}` so Jekyll does not treat them as Liquid. Keep those wrappers when editing that code.

## Preview locally

Jekyll needs Ruby.

### One-time setup (Windows)

1. Install Ruby 3.3 with the DevKit (the version GitHub Pages uses):

   ```powershell
   winget install RubyInstallerTeam.RubyWithDevKit.3.3
   ```

2. Open a **new** terminal so Ruby is on the `PATH`, then install the build tools (press Enter if it asks which components):

   ```powershell
   ridk install 3
   ```

3. Install Bundler:

   ```powershell
   gem install bundler
   ```

### Run the site

From this folder:

```sh
bundle install                   # once, and again whenever the Gemfile changes
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000/my_website/> (the `/my_website/` part is the `baseurl`). Jekyll rebuilds when a file changes; refresh the browser to see it. Stop it with `Ctrl+C`.

To only build, run `bundle exec jekyll build`; the output goes to `_site/`, which is git-ignored. Opening the HTML files directly does not work, because the links are built by Jekyll.

### Troubleshooting

- **`bundle` is not recognized**: Ruby is not installed or the terminal was opened before installing it. Do the one-time setup and open a new terminal.
- **`Could not find gem '...' in locally installed gems`**: run `bundle install` in `site`.
- **`warning: already initialized constant Gem::Platform::...`**: harmless noise from a Bundler and RubyGems version mismatch. Run `gem update --system` and `gem install bundler` to silence it.

## On-site blog

The blog has eight articles that Simone originally published on Medium, republished here in full (text, code and images):

| Article | Date | Medium |
| --- | --- | --- |
| Let’s draw pixel art on the GitHub contribution graph | 2 December 2026 | <https://medium.com/@simone-rigoni01/lets-draw-pixel-art-on-the-github-contribution-graph-10cfe4220128> |
| Hello World from dbt | 23 November 2026 | <https://medium.com/@simone-rigoni01/hello-world-from-dbt-ec4c4315056c> |
| Let’s use Docker Compose | 28 May 2025 | <https://medium.com/@simone-rigoni01/lets-use-docker-compose-9072f320ba3f> |
| Some Linear Programming with Python and Gurobi | 24 February 2025 | <https://medium.com/@simone-rigoni01/some-linear-programming-with-python-and-gurobi-8670753b9097> |
| Python Azure Durable Function Fan out/fan in pattern | 20 January 2024 | <https://medium.com/@simone-rigoni01/python-azure-durable-function-fan-out-fan-in-pattern-5217c3e21869> |
| Not the usual Python Azure durable function first example | 16 December 2023 | <https://medium.com/@simone-rigoni01/not-the-usual-azure-durable-functions-python-first-example-315ce10dab13> |
| Do You know this Flower? Image Classifier using PyTorch | 6 April 2020 | <https://medium.com/@simone-rigoni01/do-you-know-this-flower-image-classifier-using-pytorch-1d45c3a3df1c> |
| Finding Donors for CharityML Project | 18 January 2020 | <https://medium.com/@simone-rigoni01/finding-donors-for-charityml-project-e0f4a59dcea0> |

Each article shows its date, Medium's reading time ("N min read"), tags and its outro. There is no "Also published on" box any more; the links to Medium and Blogspot are in the outro. The images are stored locally in `blog/img/` as `<post-slug>-N`, numbered in the order they appear in the Medium article, including the diagrams of the two Azure Durable Functions articles that come from Microsoft Learn on Medium. Embedded YouTube players became plain links, so the pages make no third-party requests. The dbt and GitHub pixel-art posts end with "Co-Authored by: Grok Bot", as on Medium.

### Standard outro

Every post ends with the same outro, with the links changed for that post. When all three links are published:

```html
<h2>Outro</h2><p>I hope the article was interesting and thank you for taking the time to read it. The code for this project can be found in this GitHub <a href="GITHUB">repository</a>, on my Medium you can find the same <a href="MEDIUM">story</a> and on my Blogspot you can find the same <a href="BLOGSPOT">post</a> in Italian. Let me know if you have any question and if you like the content that I create feel free to <a href="https://www.buymeacoffee.com/simonerigoni">buy me a coffee</a>.</p>
```

- `GITHUB`: the project's public GitHub repository.
- `MEDIUM`: the published Medium story, in the form `https://medium.com/@simone-rigoni01/<slug>`.
- `BLOGSPOT`: the published Italian Blogspot post.

Include only real published links from `catalog.yaml` in `simonerigoni/my_projects`, as the repo READMEs do. Omit any missing, draft or scheduled platform rather than falling back to profile URLs. Drop the middle sentence entirely if none are published. When a published link is added to `catalog.yaml`, update the post's outro in the same step. Keep any post-specific disclaimer or co-author credit.

Partial combinations for the middle sentence:

- GitHub + Medium: `The code for this project can be found in this GitHub <a href="GITHUB">repository</a> and on my Medium you can find the same <a href="MEDIUM">story</a>.`
- GitHub + Blogspot: `The code for this project can be found in this GitHub <a href="GITHUB">repository</a> and on my Blogspot you can find the same <a href="BLOGSPOT">post</a> in Italian.`
- Medium + Blogspot: `On my Medium you can find the same <a href="MEDIUM">story</a> and on my Blogspot you can find the same <a href="BLOGSPOT">post</a> in Italian.`
- GitHub only: `The code for this project can be found in this GitHub <a href="GITHUB">repository</a>.`
- Medium only: `On my Medium you can find the same <a href="MEDIUM">story</a>.`
- Blogspot only: `On my Blogspot you can find the same <a href="BLOGSPOT">post</a> in Italian.`

With no published links:

```html
<h2>Outro</h2><p>I hope the article was interesting and thank you for taking the time to read it. Let me know if you have any question and if you like the content that I create feel free to <a href="https://www.buymeacoffee.com/simonerigoni">buy me a coffee</a>.</p>
```

### Adding a new blog post

1. Create the post folder `blog/<post-slug>/index.html`, for example by copying an existing post. Set the front matter (`title`, `description`, `canonical`, `og_type: "article"`, `jsonld`, `article_meta`) and write the article: header with breadcrumb, title, subtitle, date, read time and tags, then `<article class="narrow prose">` with the text.
2. Save the images in `blog/img/<post-slug>-N.png` (or `.jpg`), numbered in Medium order, and reference them as `{{ '/blog/img/<post-slug>-N.png' | relative_url }}` inside `<figure>` with `width`, `height` and `alt`.
3. End the article with the standard outro above, using only the post's real published links from `catalog.yaml` in `simonerigoni/my_projects`. Omit any missing or unpublished platform instead of falling back to profile URLs, and drop the middle sentence entirely if none are published.
4. Copy `_includes/article_meta/<existing-slug>.html` to `_includes/article_meta/<post-slug>.html` (published date and tags) and `_includes/jsonld/blog-<existing-slug>.html` to `_includes/jsonld/blog-<post-slug>.html`, update their values, and point the post's front matter at them.
5. Add the post to the list in `_includes/jsonld/blog.html`.
6. Add a card to `blog/index.html` in date order (newest first). If the post is one of the three newest, also update "Latest writing" on the home page.
7. Update the "More articles" section at the bottom of the posts, which shows two other posts.
8. Add the URL to `sitemap.xml`.
9. If the post was in the "More on Medium and Blogspot" list on `blog/index.html`, remove it from there.

## SEO

Included on every page: a unique `<title>` and meta description, a canonical URL (`https://www.simonerigoni.net/...`), Open Graph and Twitter card tags (with `og-image.png`), `lang="en"`, one `<h1>` and a semantic heading outline, alt text on images, an SVG favicon, `theme-color`. JSON-LD: `Person` on the home page, `Blog` on the blog index, `BlogPosting` on each article. `sitemap.xml` lists every page, and `robots.txt` points to it.

The canonical URLs point at `simonerigoni.net`, which now serves this site via GitHub Pages. That is intended: the canonicals are written for the final home of the site.

After going live, submit `https://www.simonerigoni.net/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

### Duplicate content with Medium

The eight articles exist on Medium and here. Search engines treat the same text on two URLs as duplicates and pick one version to show. Two ways to handle it:

1. **Site is the canonical (recommended for SEO value of the site).** The articles here already declare themselves canonical. Then set the canonical link of each Medium story to the site URL. Medium's "Import a story" tool does this automatically when you import from a URL; for stories that are already published, look for the custom canonical link in the story's advanced / SEO settings (check Medium's current menus). A canonical is a hint, not a command, so search engines can still choose the older Medium page.
2. **Medium stays canonical.** Change the canonical on the site's article pages to the Medium URL. The site then gains no search traffic from those articles, and works only as a portfolio.

Italian translations on Blogspot are different-language pages and do not need a canonical.

## Deployment

The `baseurl` in `_config.yml` is `"/my_website"`. It is only used by the local preview at <http://127.0.0.1:4000/my_website/> and does not need to be changed by hand.

On GitHub Pages, the build is done by the repository workflows (`.github/workflows/ci.yml` for pull requests, `.github/workflows/cd.yml` for `main`), through the shared action `.github/actions/build-site`. Because `site/Gemfile` exists, the action installs Ruby 3.3 and the gems from the `Gemfile`, then runs `bundle exec jekyll build` and passes the base path that GitHub Pages reports for the site (`actions/configure-pages`): `""` on the custom domain `www.simonerigoni.net`, and `/my_website` on `simonerigoni.github.io/my_website/`. This `--baseurl` option overrides the value in `_config.yml`, so the internal links match the address the site is served from. Continuous Integration also checks the built pages with html-validate.

Only the root of a domain gets `sitemap.xml` and `robots.txt` honoured, so for real SEO use the custom domain rather than a `github.io/<repo>/` sub-path.

### Old URLs

The Google Sites site used `/about`, `/services`, `/contacts`, `/nonprofit` and `/blog/<slug>` URLs. After the switch:

- `/about`, `/services` and `/blog` redirect to the same page with a trailing slash on GitHub Pages.
- The Docker Compose article keeps its old slug (`/blog/lets-use-docker-compose/`).
- `/contacts` (now `/contact/`), `/nonprofit` and the old Udacity and Gurobi post URLs would become 404s. If those matter for search results, add redirect pages (a small HTML file with a meta refresh and canonical at each old path) or a custom `404.html`.
