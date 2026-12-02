---
name: site-content
description: How this site keeps its words in content/*.yaml, and how changes to it are checked and sent for review. Use when editing site text, moving a page's words into a YAML file, adding a page, class, project or block, writing README or code comments, or preparing a PR for this repo.
---

# Site content

Kevin edits the site's words himself. All copy is in plain YAML files in `content/`, one per page. Code reads those files; it never holds copy.

## How a page file works

- `content/<page>.yaml` starts with a header comment: what the page is, its URL, and how to edit (empty value = placeholder, quote text with `:` or `#`, `{name}` / `{artist}`).
- Top fields come from `pageFields` in `src/core/content-file.ts`: `title`, `nav_label`, `mark`, `kana`, `description`, `home_tile.subtitle`, `home_tile.status` (empty status = placeholder).
- Pages on the shared section layout also have `lede:` (the line under the heading) and `blocks:`. The block type comes from the keys:
  - `heading` + `text` → paragraph
  - `heading` + `fields` → `Label: value` lines, in written order
  - `heading` + `cards` → list of `{ title, fields }`
  - `note` → short aside
  - `heading` + `pages: identity` (or `utility`) → links to the other pages
- Pages with their own view (Software, Teacher) have their own fields, described in the file's comments.
- An empty value shows as `[placeholder: …]`. For a field, the placeholder is its label. A longer hint goes in a `#` note beside the field, not in the placeholder.
- `{name}`, `{artist}`, `{artist_mark}`, `{chinese_name}`, `{main_bio}`, and `{artist_bio}` are filled from `content/identity.yaml`. Use them instead of writing a name or bio in a page file or in code.
- Layout values (grid position, tile size, icon set, HUD codes like `MOD-01`, `signal`) stay in `module.ts` / `content.ts`. Only words go in YAML.

## Code side

- `src/modules/<id>/content.ts` reads its file with `readContent('content/<id>.yaml', schema, raw)` and exports the same shape the views use. It holds no copy.
- `module.ts` is wiring only: id, slug, order, home tile placement, and `blocks: content.blocks`.
- Use `copy(hint)` for a single text value that may be empty, `pageFields` for the header, and `blocks` for page blocks. Use `z.enum` for fixed choices such as icons, and a regex for ids that become URLs.
- Schema errors must name the file and the field. After adding a schema, break the YAML on purpose once and read the error.
- Do not move text that never renders. Check that the view reads it first; delete unused text in its own commit.

## Checking a change

1. Before editing, build `main` and copy `dist/` to the scratchpad as `before/`.
2. After editing: `npm run build`, then `npx tsc --noEmit -p . 2>&1 | grep -v "\.astro' or its"` (plain tsc cannot resolve `.astro` imports; anything else is a real error).
3. `diff -r before dist`. A pure move must be byte-identical. If it is not, diff the changed pages with `sed 's/></>\n</g'` and list every difference in the PR.
4. Fill in a value temporarily, check it renders, then revert it.

## Writing style

- README, docs and code comments describe how things are. Never "moved to", "now", "still", "not yet", "done so far". Change history goes only in commit messages and PR descriptions.
- Short, plain sentences. Say what a file is for and where to edit.
- In code, write a comment only for what the code cannot show, such as why something is done. No comments that restate an import, a file path, or what a function plainly does.

## Pull requests

- Always `git fetch` first and branch from the latest `origin/main`. Never commit to `main`; Kevin reviews and merges.
- One concern per PR. Split into commits a reviewer reads in order (plumbing → move → docs).
- PR body: what changes for Kevin, "How to review" with commits in order and the file to start with, what was checked, and anything visible that changed.
- Keep `README.md` "Edit text" listing where each page's words are.
