# Verify pipeline order before revising a manuscript

## When this applies

- Apply this correction when you revise a methodology chapter, a flow diagram or stage list that describes a notebook or script pipeline.

- Apply it before you endorse moving, splitting, merging or renaming a stage.

## Verify the order against the source

- Read the actual notebook or script in execution order before you say a reorder is cleaner, equivalent or better.

- Trace what each later stage needs from earlier stages, such as a column kept for a derived comparison value after it leaves the predictor set.

- Check whether a step the manuscript shows early is only a decision taken early while the code executes it later, and name that distinction in the text instead of drawing the execution in the wrong place.

- Confirm that a column needed later still receives the imputation, encoding or other preparation it needs before the stage that uses it.

## Inventory the code before you write a stage

- Open the exact notebook or script cells for the stage you are about to write, and list the processes that are actually present in execution order before you draft anything.

- Write only processes that are present in that code, with the code snippet taken from the actual cell for each process claim.

- Leave out plausible extra analyses that the code does not run, however standard or useful they look, and say plainly when a topic the user names has no corresponding code.

- When the current stage needs the output of a later stage, restructure the current stage to work on the dataset directly or present the choice to the user, and never pull the later step earlier in the code or the manuscript merely because that makes your own implementation easier.

- Search the existing rerun result files and outputs on disk before you write a placeholder or dash for a missing result, and fill the value from the stored output when it is already there.

## Check the process numbers a reorder changes

- List the reported process numbers the current order produces, such as totals counted before and after preparation.

- Recalculate or rerun when a reorder would change any of those numbers, even when the final model metrics would stay the same.

- Treat identical final metrics as different from identical reported numbers, and say so plainly.

- Name every table and paragraph in the results chapter that a reorder would force you to change.

## Confirm what a stage means

- Ask the user what a stage does and who performs it when its name is ambiguous, such as a validation stage that could mean expert review or a code check.

- Read the code and its comments for that stage before you recommend keeping, renaming or removing it.

- Name the stage for its real actor and action, such as a code inspection of prepared data rather than expert validation.

- Never advise claiming expert validation for a check the code performed, and never describe an expert review as a technical check.

## Present the choice when text and code disagree

- Offer only the consistent routes when a proposed order differs from the code, such as keeping the manuscript aligned with the code or changing the code, rerunning it and updating the affected numbers together.

- Warn against the middle route of changing only the diagram and text while leaving the code and result tables as they are.

- Say what you verified against the source and what remains unverified when you present the routes.

## Map a flow diagram to the subchapters

- Reuse the original diagram visual format exactly when you rebuild it, including box shape, line style, text case and weight, layout pattern and start and end markers, and change only the content and order the user asked for.

- Map the diagram boxes one to one to the manuscript subchapters, so every box is a subchapter and every subchapter has a box.

- Give a step that is not a subchapter no box of its own, and mention it inside the subchapter that contains it instead.

- When you audit a diagram, flag a box without a subchapter and a subchapter without a box as separate findings, and never recommend adding a box for a code step that already lives inside a subchapter.

## Available connectors

- [Google Drive](/opt/hatch/connectors/google_drive/CONNECTOR.md) for finding the notebook, reading its current cell order and saving a revised file back to the same file.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Show the dependency check on one affected column before you redraw a large diagram, so a wrong order is caught on a small case first.

- Keep the current manuscript file untouched until the user chooses between the consistent routes, so a deferred decision leaves no half updated text.
