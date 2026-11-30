# kagancansit.github.io

This repository contains the source code for my personal portfolio website. The site showcases my professional experience, open source contributions, and blog posts focused on software engineering topics including C++, Linux, cryptography, and security.

> I'm not a web developer by trade - my focus is on C++ and security-related development. This site is a learning project, and I'm always open to feedback and contributions!

> [!WARNING]
> ## Important Notice
> Before using this repository as a template, please review the following:
> 1. **Remove Personal Content**
>   This repository contains my personal information, blog posts, and images. If you fork or clone this project, ensure you replace all personal content with your own before publishing.
> 2. **Update Configuration**
>   Modify the following files with your own information:
>   - `_config.yml` - Site title, description, social links
>   - `_config.yml` - Google Analytics ID (`google_analytics`), or remove it to disable tracking
>   - `assets/images/` - Replace personal images
>   - `_data/*.yml` - Replace experience, education, tools and open source contributions
> 3. **Publish Only After Customization**
>   Do not publish the cloned repository until you have completed the above steps to avoid displaying someone else's personal information.

### Features

- Responsive design with dark/light theme support (follows the system setting until changed, persisted via `localStorage`, flicker-free on load)
- Blog system with Markdown-based posts, pagination, and a dedicated `/blog/` archive
- Homepage content (experience, education, tools, open source contributions) driven by `_data/*.yml`
- Open source contribution cards; the project count is derived from `_data/contributions.yml`
- SEO optimized via `jekyll-seo-tag` and `jekyll-sitemap` (canonical URLs, Open Graph, sitemap.xml)
- Fast loading: no CSS framework, self-hosted fonts, optimized (WebP, lazy-loaded) images
- Content Security Policy and Referrer-Policy (meta tags; GitHub Pages cannot set headers)
- CI quality gate (Jekyll build + HTML-Proofer link/image/script checks) on every pull request

## Technology Stack

| Category | Technology |
|----------|------------|
| Static Site Generator | Jekyll 4.4.x |
| Hosting | GitHub Pages |
| Styling | Custom CSS (Sass), no framework |
| Fonts | Inter, JetBrains Mono (self-hosted) |
| Icons | Inline SVG |
| Analytics | Google Analytics |
| SEO | jekyll-seo-tag, jekyll-sitemap |
| Pagination | jekyll-paginate-v2 |

## Project Structure

```
kagancansit.github.io/
├── .github/
│   ├── workflows/            # CI (build + HTML-Proofer) and Pages deploy
│   └── dependabot.yml        # Automated dependency updates
├── _config.yml               # Jekyll configuration
├── _data/                    # Menu links and homepage content (experience, education, tools, contributions)
├── _includes/                # Reusable components
│   ├── head.html             # Meta tags, security policy, stylesheets, SEO, analytics
│   ├── nav.html              # Navigation bar + theme toggle
│   ├── footer.html           # Footer section
│   ├── blog-card.html        # Blog post preview card
│   ├── entry.html            # Experience/education entry
│   ├── pagination-nav.html   # Blog pagination controls
│   ├── social-links.html     # Social/contact links
│   └── icons/                # Inline SVG icon partials
├── _layouts/                 # Page templates
│   ├── default.html          # Base layout
│   └── post.html             # Blog post layout
├── _posts/                   # Blog posts (Markdown)
├── assets/
│   ├── css/                  # Stylesheets (Sass)
│   ├── fonts/                # Self-hosted WOFF2 fonts + licenses
│   ├── js/                   # Theme (theme-init.js), menu (site.js), analytics
│   └── images/               # Media files (WebP)
├── index.html                # Homepage
├── blog.html                 # Paginated blog archive (/blog/)
├── 404.html                  # Error page
├── robots.txt                # Search engine directives
├── Gemfile                   # Ruby dependencies
└── README.md
```

## Local Development

### Prerequisites
- Ruby 3.x
- Bundler

### Setup
```bash
# Clone repository
git clone https://github.com/KaganCanSit/kagancansit.github.io.git
cd kagancansit.github.io

# Install dependencies
bundle install

# Start development server
bundle exec jekyll serve

# Access at http://localhost:4000
```

### Build for Production
```bash
bundle exec jekyll build
# Output generated in _site/ directory
```

### Check the Build
The same check CI runs on every pull request (internal links, images, scripts):
```bash
bundle exec htmlproofer _site --disable-external --checks Links,Images,Scripts
```
Run it with a UTF-8 locale (e.g. `LANG=C.UTF-8`). Otherwise Ruby reads the pages as ASCII, skips every page containing Turkish characters and still reports success.

## Content Management

### Adding a Blog Post

Create a new Markdown file in `_posts/` with the following format:

```markdown
---
layout: post
title: "Post Title"
date: YYYY-MM-DD
lang: en
image: "/assets/images/blogs/folder/header.webp"
description: "Brief description for SEO"
---

Post content here...
```

The header `image` should be 1368×768 px (WebP): blog cards and the post page reserve space for that size before the image loads.

Also add an 800 px wide copy next to it, named `header_image-800.webp`. Blog cards are shown at about 360 px, so browsers load this smaller file instead of the full image. Without the copy the card still works and simply uses the full image. For example, with ImageMagick:

```bash
magick header_image.webp -resize 800x -quality 80 header_image-800.webp
```

Use `##` for the top-level headings inside a post: the post title is the page's only `h1`.

To embed a video, use the `video-embed` wrapper (inline `style` attributes are blocked by the security policy):

```html
<div class="video-embed">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Video title" allowfullscreen></iframe>
</div>
```

### File Naming Convention
```
_posts/YYYY-MM-DD-post-slug.md
```

### Where to Edit
- Menu links: `_data/navigation.yml`
- Homepage lists (experience, education, tools, contributions): `_data/*.yml`
- Colors, fonts and sizes: the variables at the top of `assets/css/base-site.scss`
- Share preview image (LinkedIn, X, ...) for pages without their own image: `assets/images/base_site_images/og-card.jpg` (1200×630), set in `_config.yml` under `defaults`; posts use their header image

### Content Security Policy
`_includes/head.html` contains a Content-Security-Policy meta tag (GitHub Pages cannot set HTTP headers). It allows only this site plus Google Analytics, the GitHub Sponsors button and YouTube embeds. Anything else is blocked by the browser **without a visible error**: the reason appears only in the developer console.

When adding a new external source (a script, an embed such as CodePen or an X post, a font or image host), add its host to the matching directive (`script-src`, `frame-src`, `font-src`, `img-src`, ...). Inline `<script>` blocks and `style="..."` attributes are not allowed; put code in `assets/js/` and styles in `assets/css/base-site.scss`.

## Acknowledgments

- Fonts: [Inter](https://github.com/rsms/inter) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License 1.1 (see `assets/fonts/`)

## Contributing

Contributions are welcome. For bug reports or feature suggestions, please open an [issue](https://github.com/KaganCanSit/kagancansit.github.io/issues). Pull requests should target the `main` branch.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
