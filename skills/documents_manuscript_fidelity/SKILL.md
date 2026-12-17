# Keep a manuscript faithful when excerpting, adding or auditing it

## When this applies

- Apply this correction when you excerpt chapters from a long manuscript, convert it to another format, build a new subchapter for it or audit its calculations.

- Apply it when the user cares that the content stays whole and the calculation format stays as written.

## Excerpt or convert the source itself

- Include the front matter and back matter the excerpt normally carries, such as the cover, the lists of contents, figures and tables, and the bibliography, unless the user names a narrower range.

- Delete only the parts the user names and leave everything else exactly as it stands.

- Prefer operating on the exact file the user supplied when fidelity matters, instead of rebuilding the excerpt from an editable source through a converter.

- Render pages of the result and check that equations, tables and figures survived in their original layout before delivery.

- Stop and say so when a conversion drops equations or flattens stacked fractions into inline text, instead of presenting the flattened form as fixed.

- Offer the smallest faithful operation first, such as removing named chapters from the supplied PDF, when rebuilding keeps changing the format.

## Build new pieces in the source format

- Build a new subchapter from the user file itself so its styles, font, margins and table formatting carry over.

- Mirror the source structure stage by stage, with a numbered heading for each stage and its own table or equation under that heading.

- Keep long flowing paragraphs out of a manuscript whose sections are written as numbered stages.

- Write formulas as document equations in the same stacked form the source uses, instead of inline plain text.

## Clean and verify a Word file built from the source

- Strip embedded fonts and unused media inherited from the source draft that the delivered part does not use, before you send the file.

- Treat an unexpectedly large file for its content as a sign that inherited fonts or unused media are still inside, and clean it again instead of sending it as it stands.

- Verify that every intended image is actually embedded and referenced in the document, and not present only as a caption.

- Place each image inside the subchapter that discusses it, after that subchapter heading and before the paragraph that interprets it.

- Reopen the delivered file, convert or render its pages, and view the pages that carry images before you report the file verified, because a successful build and a present caption prove neither embedding nor placement.

- Renumber tables, figures and their in-text references together after you insert, remove or move any of them.

## Audit against the manuscript text itself

- Quote the exact manuscript lines before you claim the manuscript says a number, a feature count or a stage order.

- Keep the manuscript story and the notebook or code reality as two separate facts, and name which source each figure comes from when they disagree.

- Treat numbers the user declares dummy as illustration, and check them for arithmetic that follows from their own dummy data instead of flagging the invented values as errors.

- Flag slips that stay wrong under dummy data, such as symbols swapped between text and calculation, a gain or average that does not follow from the example data, empty result cells and leftover chat sentences.

- Recheck the exact newest file the user just sent before repeating a reminder formed from an older draft.

## Dummy display images

- Label a mock interface image as a dummy design or draft display when the real interface has not been run yet.

- Draw a dummy interface as a professional user-facing system, and leave algorithm and model jargon out of the image unless the user asks for it.

- Note in the caption that the real screenshot replaces the dummy image once the interface runs.

## Available connectors

- [Google Drive](/opt/hatch/connectors/google_drive/CONNECTOR.md) for finding the manuscript file and saving the revised copy back beside it.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Show one rendered page from an excerpt or conversion before building a long file, so a lost equation or flattened fraction is caught on one page first.

- Keep the supplied file untouched until the fidelity check passes, so a failed conversion costs a redo instead of a damaged source.
