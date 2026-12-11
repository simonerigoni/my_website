# My website

[![Continuous Integration](https://github.com/simonerigoni/my_website/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/simonerigoni/my_website/actions/workflows/ci.yml?query=branch%3Amain) [![Continuous Delivery](https://github.com/simonerigoni/my_website/actions/workflows/cd.yml/badge.svg?branch=main)](https://github.com/simonerigoni/my_website/actions/workflows/cd.yml?query=branch%3Amain) [![License](https://img.shields.io/badge/license-All%20rights%20reserved-red)](LICENSE.md) [![pre-commit](https://img.shields.io/badge/pre--commit-enabled-brightgreen?logo=pre-commit)](https://github.com/pre-commit/pre-commit) [![Renovate](https://img.shields.io/badge/renovate-enabled-brightgreen?logo=renovatebot)](https://renovatebot.com)

## Introduction

Simone Rigoni's personal professional site: a data engineer with 9+ years of experience, open to data engineering and data architecture roles in Switzerland. It has six pages (home, about, experience, services, blog and contact), and the blog includes articles that Simone first published on Medium.

The site is in [`site/`](site/). It is built with [Jekyll](https://jekyllrb.com/) 3.10 through the `github-pages` gem, the same engine GitHub Pages uses.

For the folder structure, how to run the site locally, how to add a blog post and the deployment plans, see [`site/README.md`](site/README.md).

## Preview locally

From the `site` folder:

```powershell
bundle install
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000/my_website/> (the `/my_website/` part is the `baseurl` in `site/_config.yml`). The Windows setup for Ruby is in [`site/README.md`](site/README.md).

## List of activities

In the [TODO.md](TODO.md) file you can find the list of tasks and ongoing activities.

## History

- **v1 (around 2020):** Django with django-plotly-dash on an Azure VM (nginx + gunicorn), domain from Google Domains; left because of the Azure VM cost and the upkeep.
- **v2 (around 2022):** Google Sites on the same domain, left because I wanted more freedom.
- **v3 (11 Dec 2026):** static Jekyll site in this repository, built by Grok Bot and deployed by GitHub Actions to www.simonerigoni.net.

## Licensing and acknowledgements

Have a look at [LICENSE.md](LICENSE.md).

## Outro

I hope this repository was interesting and thank you for taking the time to check it out. Let me know if you have any question and if you like the content that I create feel free to [buy me a coffee](https://www.buymeacoffee.com/simonerigoni).
