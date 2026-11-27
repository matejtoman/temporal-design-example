# Figma changelog

Every change made in the Figma file from an annotation or a comment, newest first. The procedure is in [figma-review.md](figma-review.md).
To undo a change, open File › Show version history in Figma and pick the restore point named in the row.
The same log is on Figma page `11 · Changelog`.

| When | Where (page › frame, node) | Request | What changed | Restore point |
|---|---|---|---|---|
| 2026-11-27 23:10 | 04 Foundations › Radius do/dont (`16:14631`), Button states (`16:16160`), Color usage examples (`74:2908`, `74:2924`), Typography specimen (`16:14248`), Doc/Combo card (`12:2045`), Rules index row 20 (`75:2626`) | "Buttons should be sharp, no rounded corners, check temporal.io" (user decision, not an annotation) | Button specimens and focus rings bound to `radius/none`; radius copy says pills are for tags only; rule 20 marked Defined. The 06 `Button` set was already `radius/none`, so instances on 06, 07, 08 and 10 didn't change. | None: version save isn't available through the MCP. Old value was `radius/full` on every edited specimen. |
