function render({ model, el }) {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const WIDTH = 540;
  const HEIGHT = 320;
  const BOND_LENGTH = 10;
  const CELL_RANGE = 20;
  const DEFAULT_ANGLE = 0;
  const MIN_ANGLE = 0;
  const MAX_ANGLE = 10;

  const container = document.createElement("div");
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
  svg.setAttribute("role", "img");
  svg.setAttribute(
    "aria-label",
    "Two graphene honeycomb lattices, one rotated by the selected angle",
  );
  svg.style.width = "100%";
  svg.style.height = "auto";

  const movingLayer = document.createElementNS(SVG_NS, "g");
  const stationaryLayer = document.createElementNS(SVG_NS, "g");

  function createLattice(color) {
    const points = [];
    const latticeX = Math.sqrt(3) * BOND_LENGTH;
    const latticeY = 1.5 * BOND_LENGTH;

    for (let r = -CELL_RANGE; r <= CELL_RANGE; r += 1) {
      const qStart = -CELL_RANGE - Math.ceil(r / 2);
      const qEnd = qStart + 2 * CELL_RANGE + Math.abs(r % 2);

      for (let q = qStart; q <= qEnd; q += 1) {
        const x = q * latticeX + r * latticeX / 2;
        const y = r * latticeY;
        points.push({ x, y }, { x, y: y + BOND_LENGTH });
      }
    }

    const minX = Math.min(...points.map(({ x }) => x));
    const maxX = Math.max(...points.map(({ x }) => x));
    const minY = Math.min(...points.map(({ y }) => y));
    const maxY = Math.max(...points.map(({ y }) => y));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    const group = document.createElementNS(SVG_NS, "g");
    const lines = document.createElementNS(SVG_NS, "g");

    points.forEach((point, index) => {
      for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
        const other = points[otherIndex];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);

        if (Math.abs(distance - BOND_LENGTH) < 0.01) {
          const line = document.createElementNS(SVG_NS, "line");
          line.setAttribute("x1", String(point.x - centerX + WIDTH / 2));
          line.setAttribute("y1", String(point.y - centerY + HEIGHT / 2));
          line.setAttribute("x2", String(other.x - centerX + WIDTH / 2));
          line.setAttribute("y2", String(other.y - centerY + HEIGHT / 2));
          line.setAttribute("stroke", color);
          line.setAttribute("stroke-width", "1");
          lines.appendChild(line);
        }
      }
    });

    group.appendChild(lines);

    points.forEach(({ x, y }) => {
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("cx", String(x - centerX + WIDTH / 2));
      circle.setAttribute("cy", String(y - centerY + HEIGHT / 2));
      circle.setAttribute("r", "1.5");
      circle.setAttribute("fill", color);
      group.appendChild(circle);
    });

    return group;
  }

  const initialAngle = Number(model.get("angle") ?? DEFAULT_ANGLE);
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = String(MIN_ANGLE);
  slider.max = String(MAX_ANGLE);
  slider.step = "0.1";
  slider.setAttribute("aria-label", "Rotation angle in degrees");

  const angleOutput = document.createElement("output");
  angleOutput.setAttribute("aria-live", "polite");

  const controls = document.createElement("div");
  controls.append(slider, angleOutput);
  controls.style.display = "flex";
  controls.style.alignItems = "center";
  controls.style.gap = "0.75rem";
  slider.style.flex = "1";

  stationaryLayer.appendChild(createLattice("#2463a6"));
  movingLayer.appendChild(createLattice("#e05252"));
  svg.append(stationaryLayer, movingLayer);
  container.append(svg, controls);
  el.appendChild(container);

  function updateAngle(value, updateModel = true) {
    const parsedAngle = Number(value);
    const angle = Number.isFinite(parsedAngle)
      ? Math.max(MIN_ANGLE, Math.min(MAX_ANGLE, parsedAngle))
      : DEFAULT_ANGLE;

    slider.value = String(angle);
    angleOutput.textContent = `${angle.toFixed(1)}°`;
    movingLayer.setAttribute(
      "transform",
      `rotate(${angle} ${WIDTH / 2} ${HEIGHT / 2})`,
    );

    if (updateModel) {
      model.set("angle", angle);
      model.save_changes?.();
    }
  }

  const onSliderInput = () => updateAngle(slider.value);
  const onModelChange = () => updateAngle(model.get("angle"), false);

  slider.addEventListener("input", onSliderInput);
  model.on("change:angle", onModelChange);
  updateAngle(initialAngle, false);

  return () => {
    slider.removeEventListener("input", onSliderInput);
    if (typeof model.off === "function") {
      model.off("change:angle", onModelChange);
    }
    container.remove();
  };
}

export default { render };