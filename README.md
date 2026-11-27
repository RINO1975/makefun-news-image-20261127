# World News — Friday 27 November 2026

An original newspaper front page covering 35 verified stories across seven regions and twelve fields. Three illustrated leads cover the EU summit's formal no-deal conclusion, Trump's call for Putin to pull back and G20 invitation, and New Zealand's hung parliament. Ten smaller original SVG illustrations, a seven-event UTC chronology, six key numbers, a hand-drawn world map, 22 briefs and a date-check panel complete the page. All news comes exclusively from the supplied verified list; earlier reports and future results are distinguished explicitly.

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/RINO1975/makefun-news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/RINO1975/makefun-news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

Run with Node 22.18 or later:

```sh
node main.ts
# Local verification destination:
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program uses only Node standard-library modules. It verifies the embedded image's signature, size, dimensions and fixed SHA-256 before writing identical bytes to `MAKEFUN_OUTPUT_DIR/entry.png`, defaulting to `/output/entry.png`. It has no network calls, clock reads or randomness. Chrome is needed only to rebuild the artwork, never at competition runtime.

`stories.md` preserves the supplied source list verbatim, including trust tags, approximate UTC timestamps, regional counts, date exclusions and coverage cutoff (~19:00 UTC). Region counts: Europe 8, Asia 7, Middle East 4, North America 12, South America 2, Oceania 1, Africa 1. CONFIRMED means 2+ outlets; OFFICIAL means on the record; REPORTED means one outlet. Headlines and brief descriptions in the image are condensed from that list.

The editable artwork is `page.html`, a self-contained 1024 × 1024 HTML page with original inline SVG. Re-render from this directory with:

```sh
chromium --headless --no-sandbox --disable-gpu --disable-dev-shm-usage \
  --hide-scrollbars --window-size=1024,1024 --force-device-scale-factor=1 \
  --screenshot=entry.png "file://$PWD/page.html"
```

If the artwork changes, update the fixed SHA-256 in `main.ts` after checking the new PNG. `preview-300.png` is a 300-pixel-wide inspection copy; the competition output is always `entry.png`.

Verification: the PNG is 1024 × 1024 and 328,796 bytes (under 1 MiB). Its SHA-256 is `f0d2a873a49ef9ffb86187cabce16516be937dfb383cb6bf1f4cd515b709c791`. Full-size and 300 px inspections confirm a clean rendering; the date, key numbers and lead headlines read at thumbnail size, while detailed briefs and source lines need the full-size image. All six number labels have 8 px of clearance above the strip divider. Local runtime outputs are compared byte for byte in two separate directories.

This is a local build only. No GitHub repository was created and no submission or remote grade was requested. Transcript bundling and server-side competition gates remain the parent workflow’s responsibility.
