// Diamond crystal unit cell widget for JupyterLab
// Created with an AI Model (ChatGPT-6 Luna) using the following design criteria:
// - The widget should be a self-contained module that can be imported and used in JupyterLab.
// - The widget should render a 3D representation of a diamond crystal unit cell using SVG.
// - The widget should allow users to rotate the crystal by clicking and dragging the mouse.
// - The widget should display carbon atoms at the corners, face centers, and interior of the unit cell.
// - The widget should display bonds between nearest neighbor atoms.
// - The widget should be responsive and adjust its size based on the container element.
// - Use the python code of https://gitlab.kwant-project.org/solidstate/lectures/-/blob/main/docs/9_crystal_structure.md?ref_type=heads&plain=1#L710 as inspiration


function render({ model, el }) {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const WIDTH = 560;
  const HEIGHT = 390;
  const CENTER_X = WIDTH / 2;
  const CENTER_Y = HEIGHT / 2;
  const SCALE = 200;
  const DEFAULT_AZIMUTH = 35;
  const DEFAULT_ELEVATION = 25;

  const corners = [];
  for (const x of [0, 1]) {
    for (const y of [0, 1]) {
      for (const z of [0, 1]) {
        corners.push([x, y, z]);
      }
    }
  }

  const faceCenters = [
    [0, 0.5, 0.5],
    [1, 0.5, 0.5],
    [0.5, 0, 0.5],
    [0.5, 1, 0.5],
    [0.5, 0.5, 0],
    [0.5, 0.5, 1],
  ];
  const interiorAtoms = [
    [0.25, 0.25, 0.25],
    [0.25, 0.75, 0.75],
    [0.75, 0.25, 0.75],
    [0.75, 0.75, 0.25],
  ];
  const atoms = [...corners, ...faceCenters, ...interiorAtoms];
  const nearestBondLength = Math.sqrt(3) / 4;

  const container = document.createElement("div");
  container.style.maxWidth = `${WIDTH}px`;
  container.style.margin = "0 auto";
  container.style.fontFamily = "system-ui, sans-serif";
  container.style.color = "#202a36";

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
  svg.setAttribute("role", "img");
  svg.setAttribute(
    "aria-label",
    "Rotatable diamond crystal unit cell showing carbon atoms and bonds",
  );
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "auto";
  svg.style.touchAction = "none";
  svg.style.cursor = "grab";

  const bondsGroup = document.createElementNS(SVG_NS, "g");
  const edgesGroup = document.createElementNS(SVG_NS, "g");
  const atomsGroup = document.createElementNS(SVG_NS, "g");
  svg.append(bondsGroup, edgesGroup, atomsGroup);

  function clipToCell(start, end) {
    let lower = 0;
    let upper = 1;

    for (let axis = 0; axis < 3; axis += 1) {
      const direction = end[axis] - start[axis];
      if (Math.abs(direction) < 1e-10) {
        if (start[axis] < 0 || start[axis] > 1) return null;
        continue;
      }

      let first = (0 - start[axis]) / direction;
      let second = (1 - start[axis]) / direction;
      if (first > second) [first, second] = [second, first];
      lower = Math.max(lower, first);
      upper = Math.min(upper, second);
      if (lower > upper) return null;
    }

    return [
      start.map((value, axis) => value + lower * (end[axis] - value)),
      start.map((value, axis) => value + upper * (end[axis] - value)),
    ];
  }

  function createLine(group, start, end, className) {
    const line = document.createElementNS(SVG_NS, "line");
    line.classList.add(className);
    line.dataset.start = start.join(",");
    line.dataset.end = end.join(",");
    group.appendChild(line);
    return line;
  }

  for (let first = 0; first < atoms.length; first += 1) {
    for (let second = first + 1; second < atoms.length; second += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        for (let dy = -1; dy <= 1; dy += 1) {
          for (let dz = -1; dz <= 1; dz += 1) {
            const start = atoms[first];
            const end = [
              atoms[second][0] + dx,
              atoms[second][1] + dy,
              atoms[second][2] + dz,
            ];
            const distance = Math.hypot(
              start[0] - end[0],
              start[1] - end[1],
              start[2] - end[2],
            );
            if (Math.abs(distance - nearestBondLength) < 1e-8) {
              const clipped = clipToCell(start, end);
              if (clipped) {
                createLine(bondsGroup, clipped[0], clipped[1], "bond");
              }
            }
          }
        }
      }
    }
  }

  for (const start of corners) {
    for (let axis = 0; axis < 3; axis += 1) {
      if (start[axis] !== 0) continue;
      const end = [...start];
      end[axis] = 1;
      createLine(edgesGroup, start, end, "cell-edge");
    }
  }

  atoms.forEach((position, index) => {
    const atom = document.createElementNS(SVG_NS, "circle");
    atom.classList.add("atom");
    atom.dataset.position = position.join(",");
    atom.setAttribute("r", index < corners.length ? "7" : "6");
    atom.setAttribute("aria-label", "Carbon atom");
    atomsGroup.appendChild(atom);
  });

  bondsGroup.querySelectorAll(".bond").forEach((line) => {
    line.setAttribute("stroke", "#708090");
    line.setAttribute("stroke-width", "2");
    line.setAttribute("stroke-linecap", "round");
  });
  edgesGroup.querySelectorAll(".cell-edge").forEach((line) => {
    line.setAttribute("stroke", "#263746");
    line.setAttribute("stroke-width", "1.5");
    line.setAttribute("stroke-linejoin", "round");
  });
  atomsGroup.querySelectorAll(".atom").forEach((atom) => {
    atom.setAttribute("fill", "#d9e2ec");
    atom.setAttribute("stroke", "#263746");
    atom.setAttribute("stroke-width", "2");
  });

  container.appendChild(svg);
  el.appendChild(container);

  function project(position, azimuth, elevation) {
    const angleZ = (azimuth * Math.PI) / 180;
    const angleX = (elevation * Math.PI) / 180;
    const x = position[0] - 0.5;
    const y = position[1] - 0.5;
    const z = position[2] - 0.5;
    const rotatedX = x * Math.cos(angleZ) - z * Math.sin(angleZ);
    const rotatedZ = x * Math.sin(angleZ) + z * Math.cos(angleZ);
    const rotatedY = y * Math.cos(angleX) - rotatedZ * Math.sin(angleX);
    const depth = y * Math.sin(angleX) + rotatedZ * Math.cos(angleX);

    return {
      x: CENTER_X + rotatedX * SCALE,
      y: CENTER_Y - rotatedY * SCALE,
      depth,
    };
  }

  function drawLine(line, azimuth, elevation) {
    const start = line.dataset.start.split(",").map(Number);
    const end = line.dataset.end.split(",").map(Number);
    const projectedStart = project(start, azimuth, elevation);
    const projectedEnd = project(end, azimuth, elevation);
    line.setAttribute("x1", String(projectedStart.x));
    line.setAttribute("y1", String(projectedStart.y));
    line.setAttribute("x2", String(projectedEnd.x));
    line.setAttribute("y2", String(projectedEnd.y));
  }

  let azimuth = DEFAULT_AZIMUTH;
  let elevation = DEFAULT_ELEVATION;

  function updateOrientation(azimuthValue, elevationValue, updateModel = true) {
    const parsedAzimuth = Number(azimuthValue);
    const parsedElevation = Number(elevationValue);
    azimuth = Number.isFinite(parsedAzimuth)
      ? Math.max(-180, Math.min(180, parsedAzimuth))
      : DEFAULT_AZIMUTH;
    elevation = Number.isFinite(parsedElevation)
      ? Math.max(-80, Math.min(80, parsedElevation))
      : DEFAULT_ELEVATION;

    bondsGroup.querySelectorAll(".bond").forEach((line) => {
      drawLine(line, azimuth, elevation);
    });
    edgesGroup.querySelectorAll(".cell-edge").forEach((line) => {
      drawLine(line, azimuth, elevation);
    });
    atomsGroup.querySelectorAll(".atom").forEach((atom) => {
      const position = atom.dataset.position.split(",").map(Number);
      const projected = project(position, azimuth, elevation);
      atom.setAttribute("cx", String(projected.x));
      atom.setAttribute("cy", String(projected.y));
      atom.style.opacity = String(0.65 + ((projected.depth + 0.9) / 1.8) * 0.35);
    });

    if (updateModel) {
      model.set("azimuth", azimuth);
      model.set("elevation", elevation);
      model.save_changes?.();
    }
  }

  let dragStart = null;
  const onPointerDown = (event) => {
    dragStart = {
      x: event.clientX,
      y: event.clientY,
      azimuth,
      elevation,
    };
    svg.style.cursor = "grabbing";
    svg.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!dragStart) return;
    const bounds = svg.getBoundingClientRect();
    const scaleX = WIDTH / bounds.width;
    const scaleY = HEIGHT / bounds.height;
    updateOrientation(
      dragStart.azimuth + (event.clientX - dragStart.x) * scaleX * 0.45,
      dragStart.elevation - (event.clientY - dragStart.y) * scaleY * 0.45,
    );
  };
  const onPointerUp = (event) => {
    dragStart = null;
    svg.style.cursor = "grab";
    if (svg.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }
  };
  svg.addEventListener("pointerdown", onPointerDown);
  svg.addEventListener("pointermove", onPointerMove);
  svg.addEventListener("pointerup", onPointerUp);
  svg.addEventListener("pointercancel", onPointerUp);

  const onAzimuthChange = () =>
    updateOrientation(model.get("azimuth"), elevation, false);
  const onElevationChange = () =>
    updateOrientation(azimuth, model.get("elevation"), false);
  model.on("change:azimuth", onAzimuthChange);
  model.on("change:elevation", onElevationChange);

  updateOrientation(
    model.get("azimuth") ?? DEFAULT_AZIMUTH,
    model.get("elevation") ?? DEFAULT_ELEVATION,
    false,
  );

  return () => {
    svg.removeEventListener("pointerdown", onPointerDown);
    svg.removeEventListener("pointermove", onPointerMove);
    svg.removeEventListener("pointerup", onPointerUp);
    svg.removeEventListener("pointercancel", onPointerUp);
    if (typeof model.off === "function") {
      model.off("change:azimuth", onAzimuthChange);
      model.off("change:elevation", onElevationChange);
    }
    container.remove();
  };
}

export default { render };