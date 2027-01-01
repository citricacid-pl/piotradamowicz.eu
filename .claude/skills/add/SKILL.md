---
name: add
description: Add new content to the site, working on the text together until Piotr writes `gotowe`.
argument-hint: "[section] [text or topic]"
disable-model-invocation: true
---

# Add content

The fields of each section are the types in `src/content/<section>.ts`; the file layout and image formats are in `AGENTS.md`, "Routes and content". Copy the style of the entries already in `content`, except those with `example: true`.

1. **Collect the brief.** Take what Piotr already gave with the command and ask only for the rest, in one go:
   - the section: Learning, Music, Projects or Contact;
   - the content: a finished text, notes, or a topic, and the language it is in;
   - whether to polish the text, or keep his wording and only point out mistakes;
   - whether to translate it into the other languages of the site (`LANGS` in `src/i18n.ts`).

   If the content already exists on the site, ask whether he wants to update it instead.

2. **Fill in the data.** Propose what you can work out (slug, description, tags or categories, today's date) and ask for what only Piotr knows: links, year, genre, technologies, a screenshot or cover. Reuse existing tags and categories, spelled the same way; say so when you propose a new one, because a project category becomes a new filter. The slug is in English, the same for every language, and becomes the address, so Piotr confirms it. Facts come from Piotr: where one is missing, ask.

   | Section | Where | Good to know |
   | --- | --- | --- |
   | Learning | one file per language | the date sets the order |
   | Projects | one file per language | ask whether it is a client project under confidentiality; if so, leave out the name, screenshot and identifying links |
   | Music | `music.json` of both languages, always; an untranslated description goes only into the file of its language | ask whether it is a single, a new album or a track of an existing album, and where in the list it goes |
   | Contact | `content/contact.json`, shared by all languages | no text to translate; the QR code is made during the build |

3. **Work on the text until `gotowe`.** Show the whole draft in the chat, with its title and description, and change it with each of Piotr's remarks. Only the message `gotowe` closes this step; "ok" or "looks good" approves one remark. Remind him of the command with the first draft, then every third version or so, and whenever he sounds finished. In a long session keep the current draft in the scratchpad.

   If he wants a translation, make it from the closed text, show it, and close it with its own `gotowe`. Without a translation, Learning and Projects get a file only in the language of the text, and the site shows a note about it.

   For content without a text of its own, such as a contact link or a track without a description, show the data once and ask for the same `gotowe`.

4. **Prepare the files.** Write the closed texts word for word into `content`. Convert images to WebP in the size from `AGENTS.md`, cropped rather than stretched, and look at the result. If this is the first real entry in a section that still has `example: true` content, ask whether to remove the examples.

   The repository is public from the push on, before any release: point out private data, secrets or client names in the texts and images before going further.

5. **Hand over to the `site-change` skill.** The prepared files are the change, so they belong in its pull request. If its checks call for a change in a closed text, show Piotr the change first.
