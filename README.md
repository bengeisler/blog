# blog

A [Hugo](https://gohugo.io/) site with its own theme, `themes/preprint`, published to GitHub Pages.

    make                              # preview at http://localhost:1313/, drafts included
    make HOST=$(ipconfig getifaddr en0)   # the same, reachable from a phone on the Wi-Fi
    make HOST=$(tailscale ip -4)      # the same, from anywhere via Tailscale
    docker build --output public .    # build exactly what gets published

To write an article, create `content/blog/my-article.md`:

    ---
    title: My Article
    date: 2026-12-22
    draft: true          # remove to publish
    intro: Optional, shown in larger text above the article.
    ---

The buttons to the previous and next article appear by themselves. The left and right
arrow keys do the same, and so do `h` and `l`.
On every page, `j` and `k` scroll, `d` and `u` scroll by half a page, and `gg` and `G` jump to the top and the bottom.

Pushing to `main` publishes. For an article with images, use a directory:
`content/blog/my-article/index.md` with the images next to it, and
`![alt text](image.png "Caption")`. Add `#invert` to the file name of a drawing with
dark lines (`drawing.svg#invert`), so that it stays visible in dark mode.

To show a file name above a code block, write ` ```rust {file="src/main.rs"} `.

The accent colour is `--accent` in `themes/preprint/assets/main.css`, once for light and once for dark mode. Code uses it for keywords, `--string` for strings and `--number` for numbers and constants.

`{{< todo "What is missing" >}}` marks a gap: highlighted in the preview, it stops the published build.
