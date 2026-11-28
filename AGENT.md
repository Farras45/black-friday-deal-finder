# AGENT.md — Friday Finder build notes

Built 29 Nov 2026, ~05:40–06:55 WIB, for bounty black-friday-deal-finder-01
($250, closes 29 Nov 2026 07:42 WIB).

- 41 deals researched live via web search from named roundups (The Shortcut,
  TradingView/Benzinga, CNN Underscored, Yahoo Shopping, Product Bible,
  ComicBook, Sale Bandit). No starter deals or starter design reused; the
  starter's main.ts/serve.ts/vendor were used as the hand-in scaffold only.
- Discount % is computed in deals.js from sale vs usual price; a node check
  verified all 41 percentages and the category/store counts.
- Screenshots: real Playwright headless-shell renders of the served site
  (desktop 1280x800 x2, phone 390x844 x1), JPEG quality 80, all under 256 KiB.
- main.ts run twice into out/; outputs compared byte-for-byte.
- Session: this build agent's session (see parent coordinator for UUID).
