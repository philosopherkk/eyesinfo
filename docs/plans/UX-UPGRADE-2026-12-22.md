# UX upgrade — 2026-12-22

Preview only. This change must not merge to `main` until KK says Merge. No production deploy.

Branch base: `feat/ui-2000-logos` at `2bf79fbebc0b9d13f60c7f20ea5c9a69a80a5716`.

KK: do what the law permits; do **not** do the symptoms search.

## Implemented

1. Daily eye fact: 12-second auto-rotation removed. Manual 上一則 / 下一則 (localized) and a 第 X / N 則 counter. `prefers-reduced-motion` keeps scrolling/animation quiet.
2. Myth/fact `<summary>`: chevron plus localized 查看事實 / 收起. Print CSS opens the takeaways so they stay legible on paper.
3. Sticky-header clearance: `--header-h` follows the observed header height (including type-size changes). Heading `scroll-margin-top` uses that value so TOC jumps do not land under the sticky bar.
4. Floating 回到頁頂 control, shown after about 600px of scroll, hidden when printing, clear of the bottom nav and safe area, with a visible text label.
5. Quiz state resets when the topic id changes (`key={topicId}`).
6. Quiz distractors are same-topic sentences from that page’s approved key points, blocks, and existing myth-fact extraction. Immediate gentle feedback shows the exact approved sentence. A wrong pick is not presented as a diagnosis.
7. Homepage anatomy cards: topic-count badges and expand/collapse `aria-label`s. Duplicate homepage footer links removed because AppShell already renders the same legal / privacy / accessibility / resources links. No homepage search bar.
8. `TopicRow` uses the locale-aware link so `?lang=` stays intact.

## Held pending the compliance check

These were requested in the original UI list and then held. They are **not** on this branch:

- Estimated reading time on the topic page
- Print action（列印單張 / `window.print()`）
- Audio pill（🎧 語音導讀）on `TopicRow`

## Skipped because KK excluded symptom search

- Homepage search bar
- Symptom placeholder examples（飛蚊、眼乾、白內障、老花）
- Symptom quick-pick hooks and starter symptom chips
- Search changes that surface emergencies from symptom words

## Left because U14 needs expanded scope approval

Shared shell and search files were not edited for the U14 batch:

- Viewport `maximum-scale`
- Font control in the sticky header
- Moving layout control
- Saved-count badge
- Search normalization
- TOC threshold
- Saved-page remove / print

Tiny shared CSS / root mounts used only so the permitted items work: `--header-h` observation, heading scroll margin, back-to-top placement, myth/fact print rules.

## Unchanged on purpose

- `src/data/topics.ts`, `src/data/extra-topics.ts`, `src/data/procedure-day-topics.ts`
- `CONTENT_VERSION` remains `1.85`
- Site review date unchanged
- 不能代替註冊醫生, emergency / 999 prominence, `/qr` unlisted
- Topic-body `h2`, TopicRelated before TopicRefs
