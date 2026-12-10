# Room concept skill

A BB skill for turning a brief, sketch, or measured plan into a residential design review and editable concept. The intake asks one question at a time and starts with the terms South Indian clients use on site.

## Start in BB

Open this repository as a BB project and start a new thread. Run `/room-concept`. The project skill lives under `.bb/skills/room-concept/` and carries its own instructions, setup script and fictional planner example. To use it in another BB project, copy the complete `room-concept` directory into that project's `.bb/skills/`. Review any existing skill with the same name before replacing it.

## Set up and verify the planner

Use Node.js 20 or later and npm. From the project root, run:

```sh
node .bb/skills/room-concept/scripts/setup.mjs --install
```

Setup reuses available dependencies and a compatible browser. It installs missing packages and Chromium in the project's ignored cache, then checks annotation, furniture editing, PDF output and 3D on a fictional two-room plan. Rerun without `--install` for a check without downloads. If the host needs an existing Chromium path or software WebGL, see [First-run setup](.bb/skills/room-concept/references/first-run-setup.md).

```sh
node .bb/skills/room-concept/scripts/setup.mjs --serve
```

Open the printed local URL for the demo. Pass a model directory after `--serve` to preview a prepared project. The design and site review remain separate from planner readiness.

## Intake example

> Client “We have four cents.”
>
> Next question “How many feet wide is the plot along the road?”

On the following turn, ask for the depth or survey, depending on what was supplied. Record plot area, boundary geometry, clear inside room sizes, and building area as different quantities. Read back the brief before drawing.

See the [skill](.bb/skills/room-concept/SKILL.md), [guided intake](.bb/skills/room-concept/references/south-indian-intake.md), and [design review](.bb/skills/room-concept/references/residential-design-review.md).

The fictional demo adapts the MIT-licensed [floorplan-3d planner](https://github.com/wy51ai/floorplan-3d). Its license is included with the demo.
