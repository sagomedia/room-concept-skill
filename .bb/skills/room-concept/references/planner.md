# Planner workflow

Use this when building or revising a room and checking the shared result. Run [First-run setup](first-run-setup.md) to verify the bundled [fictional planner demo](../assets/demo/index.html). Copy it into a new model directory to start a project and use the outline in [Client review](client-review.md) for the review sheet.

## Author the model

- Start from the [client brief](client-intake.md). For a drawing conversion, check the modeled outline, openings, fixed fixtures, and known dimensions against the source before preparing a proposed layout. Preserve an existing plan when the client needs a before and after comparison.
- Work from an existing compatible model or the bundled demo. The planner uses one HTML page per concept and locally served Three.js assets. Keep project files and browser storage keys separate. For a revision, check the saved state and its relationship to the base model before changing either.
- The reference page defines walls, windows, doors, floor polygons, and furniture in `WALLS`, `WINS`, `DOORS`, `ROOMS`, and `defaultFurniture()`. Its plan uses millimeters. Check dimension labels, entry markers, plan bounds, and the 3D camera after changing the footprint. Match a baseline screenshot before changing the engine or styling.
- Compare supplied ceiling and opening heights with the 3D template's defaults. Set supplied heights where the model supports them. If a view still uses a default, label the height as assumed and record the difference for review.
- The AI coding step translates the inputs to geometry. The trial page opens the prepared room. Describe this as an assisted workflow unless an in-app import actually exists. Its PNG export is a visual. The current JSON export stores edits for the prepared room, so an editable handoff to a different tool needs the actual geometry and a compatible export tested in that tool.
- For a known product detail, use an explicit property or an asset with the right detail. Check agreement between 2D symbols and 3D fixtures. A vanity's measured width alone does not specify its basin count.
- Before delivery, open the actual 2D plan and 3D view. Check major furniture, fixtures, and openings against the brief and source. Make a representative furniture edit in an isolated browser session or restore the original state afterward. Check that both views reflect the edit. Capture the same revision for the PDF and save the images before closing the browser session.
