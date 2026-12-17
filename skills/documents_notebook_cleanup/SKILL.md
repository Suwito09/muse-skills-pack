# Clean notebooks without losing stage boundaries

## Match the comment granularity

- Treat a request to remove unnecessary comments or text as a request to remove long explanations, not every marker.

- Keep or add one short marker at each sub-stage boundary inside a cell when the boundary is not obvious from the code alone.

- Name the marker for the stage it starts, such as imputation, encoding or scaling, in the language the user uses in the file.

- Ask one short question about granularity when the request could mean either no comments or sparse markers and the file has many stages.

## Verify the content is unchanged

- Diff the executable code or formulas before and after a cleanup when the user asked for no code change.

- Report what the diff showed when you deliver the cleaned file.

- Restore any executable line that changed during cleanup and rerun the diff before sending.

## Check the file state before diagnosing

- Check the file sharing and owner state in Drive before explaining a Colab banner or prescribing a copy or share workaround.

- Say what the check showed and base the workaround on that state.

- Admit a guessed cause plainly when a later check contradicts it and give the corrected cause.

## Available connectors

- [Google Drive](/opt/hatch/connectors/google_drive/CONNECTOR.md) for finding the notebook, checking its sharing and owner state, and saving the cleaned file back to the same file.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Show the user a short sample of the marker style on one cell before a large cleanup when the preferred granularity is unclear.

- Keep the original file untouched until the cleaned copy passes the diff check, so a wrong granularity guess costs one redo instead of a restore.
