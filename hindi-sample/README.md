# Hindi sample (parked, not live)

Hindi text for the sample the author approved: language button, menu, home page (top part, preface, journeys), कर्पूरगौरं, the calves story, शैव पुराण and विश्वरूप दर्शन. Nothing in the site reads this folder.

## Files
- `<group>.hi`: one line per text, `index|Hindi` (`⏎` is a line break). The index points into `<group>.json`, which holds the source file, line and Marathi text. An index that is missing needs no change (Sanskrit, or the same word in both languages) or was outside the sample.
- `verses.hi`, `extra.json`: the daily verse, and short labels by Marathi text.
- `apply.cjs`, `lits.cjs`: put the Hindi in place of the Marathi in a copy of the repo. `patch.py`: digits, calendar, language button.
- `assemble.py`, `inject.js`, `shell.html`: build the preview. `dump.cjs`, `left.py`, `t.cjs`: checks.

The scripts carry paths of the machine they were written on, and `files.txt`/`.json` match the Marathi text at commit 5220693. Run them on a copy of the repo, never in the main folder: `apply.cjs` overwrites the Marathi.

## Style agreed
- Simple, natural Hindi in full connected sentences; no word-for-word Marathi or English.
- Respectful forms for gods and scholars: भगवान विष्णु ने कहा, श्रीकृष्ण कहते हैं, ब्रह्मा जी.
- "शेयर करें", never "भेजें". Digits 1, 2, 3. Sanskrit unchanged.
- Calendar months end at the full moon (north Indian reckoning), so in कृष्ण पक्ष the month is one ahead of the Marathi.

## Plan
1. Hindi as a third language, full home page, menus, concepts, people, Living Knowledge, pictures and buttons
2. Hymns, verse pages, subhāṣitas and mahāvākyas with cards
3. Topic pages
4. Daily posts, WhatsApp text, quiz

Each stage goes to the author as a private link. Hindi does not go to `main` before the author approves it.
