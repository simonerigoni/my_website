# My website

[![Continuous Integration](https://github.com/simonerigoni/my_website/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/simonerigoni/my_website/actions/workflows/ci.yml?query=branch%3Amain) [![Continuous Delivery](https://github.com/simonerigoni/my_website/actions/workflows/cd.yml/badge.svg?branch=main)](https://www.simonerigoni.net/) [![License](https://img.shields.io/badge/license-All%20rights%20reserved-red)](LICENSE.md) [![pre-commit](https://img.shields.io/badge/pre--commit-enabled-brightgreen?logo=pre-commit)](https://github.com/pre-commit/pre-commit) [![Renovate](https://img.shields.io/badge/renovate-enabled-brightgreen?logo=renovatebot)](https://renovatebot.com)

## Introduction

Simone Rigoni's personal professional site: a data engineer with 9+ years of experience, open to data engineering and data architecture roles in Switzerland. It has six pages (home, about, experience, services, blog and contact), and the blog includes articles that Simone first published on Medium.

The site is in [`site/`](site/) and is published at [www.simonerigoni.net](https://www.simonerigoni.net/).

For the folder structure, how to add a blog post and more details about the deployment, see [`site/README.md`](site/README.md).

## Software and libraries

The site is built with [Jekyll](https://jekyllrb.com/) 3.10 through the `github-pages` gem, the same engine GitHub Pages uses. Jekyll needs Ruby: the GitHub Actions build uses Ruby 3.3, and the local setup below installs the same version.

## Local configuration

Jekyll needs Ruby. On Windows, the one-time setup is:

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

Then, from the `site` folder, install the gems (once, and again whenever the Gemfile changes):

```powershell
bundle install
```

## Code Quality

Code quality is maintained through automated checks using pre-commit.

Pre-commit is a framework for managing and maintaining multi-language pre-commit hooks. A pre-commit hook is a script that runs before a commit operation in a version control system. This allows to shift left code quality checks and remediations. You can change the hooks by updating the file `.pre-commit-config.yaml`.

To trigger the pre-commit hooks without an actual commit you can run `pre-commit run --all-files -v`.

The Continuous Integration workflow (`.github/workflows/ci.yml`) runs the same pre-commit hooks on every push to `main` and on every pull request.

## Testing

The site has no unit tests. On pull requests, the Continuous Integration workflow builds the site with the same `.github/actions/build-site` action as Continuous Delivery, checks the built pages with [html-validate](https://html-validate.org/), and uploads the built site as an artifact. This job never deploys.

## Running the code

From the `site` folder, after `bundle install`:

```powershell
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000/my_website/> (the `/my_website/` part is the `baseurl` in `site/_config.yml`). The Windows setup for Ruby is in [Local configuration](#local-configuration).

To only build the site, run `bundle exec jekyll build`; the output goes to `site/_site/`, which is git-ignored.

## Deployment

The site is deployed to GitHub Pages by the Continuous Delivery workflow (`.github/workflows/cd.yml`) on every push to `main`. The build is done by the shared action `.github/actions/build-site`: because `site/Gemfile` exists, the action installs Ruby 3.3 and the gems from the `Gemfile`, then runs `bundle exec jekyll build` and passes the base path that GitHub Pages reports for the site. On the custom domain `www.simonerigoni.net` this base path is empty, so it overrides the `"/my_website"` `baseurl` in `site/_config.yml`, which is only used by the local preview. The deploy itself uses the shared `cd.yml` workflow from [simonerigoni/github](https://github.com/simonerigoni/github).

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
