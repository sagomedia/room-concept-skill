# First-run setup

Use this when the user requests modeling, a visual demo, or a PDF from the interactive planner. Intake, written review, and unit clarification can proceed while setup runs.

Run from the project root. Replace the script path with the actual skill location if the skill is installed elsewhere.

```sh
node .bb/skills/room-concept/scripts/setup.mjs --install
```

The script checks Node.js 20 or later, the fictional planner files, the lockfile versions of Three.js and Playwright Core, and a usable Chromium. It reuses a matching toolchain and an available browser. It installs missing npm packages and Chromium into a project cache. It then opens the demo, checks the annotated dimensions, moves and undoes a sofa, generates a PDF, and opens the 3D view. Rerun without `--install` to check without downloading anything.

- Use `ROOM_CONCEPT_RUNTIME` for a different writable cache root. The default is `.room-concept-runtime/` under the working directory. Keep that directory out of version control.
- Use `ROOM_CONCEPT_CHROMIUM` for an existing Chrome or Chromium executable. Use `ROOM_CONCEPT_SOFTWARE_WEBGL=1` on a host that needs software WebGL.
- If Node or npm is missing, request or use the host's approved installation method. If Chromium fails with missing system libraries, use the host's supported method to install those libraries. Report the specific blocked capability and continue intake or written review.
- Prepare a project folder with a new `index.html` copied from the fictional demo. Keep customer model files outside the skill package. Run `node .bb/skills/room-concept/scripts/setup.mjs --serve path/to/model` for a loopback preview. The script prints the port and supplies the pinned Three.js imports. Omit the model folder to open the demo.
- Treat external hosting, access permissions, and CAD or BIM exchange as separate checks. Confirm the intended access, then verify the exact client link or receiving application with the actual file. The loopback preview stays on its host.
