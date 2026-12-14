export function studio(room: HTMLImageElement) {
  const screen = document.createElement("canvas");
  screen.width = 1672;
  screen.height = 941;
  const base = screen.getContext("2d")!;
  base.drawImage(room, 0, 0, 1672, 941);
  // Match the terminal to the right monitor's perspective.
  base.save();
  base.beginPath();
  base.moveTo(1498, 237);
  base.lineTo(1585, 204);
  base.lineTo(1575, 410);
  base.lineTo(1492, 389);
  base.fillStyle = "#0d0e16";
  base.fill();
  base.clip();
  base.transform(1, -0.28, -0.044, 1, 1502, 257);
  base.font = "8px monospace";
  base.fillStyle = "#c8bddf";
  base.fillText("tunay@studio", 0, 0);
  base.fillStyle = "#98e8d1";
  base.fillText("$ opengithub", 0, 16);
  base.restore();
  return (c: CanvasRenderingContext2D, t: number, turn: number) => {
    c.save();
    const zoom = 1.006 + Math.max(0, turn) * 0.045;
    c.translate(836, 470);
    c.scale(zoom, zoom);
    c.translate(-836 + turn * 5, -470);
    c.drawImage(screen, 0, 0);
    if (t) {
      for (const [x, y] of [
        [1313, 458],
        [1353, 443],
      ]) {
        for (let i = 0; i < 50; i += 2) {
          const dy =
            Math.sin((Math.PI * i) / 50) ** 2 *
            (Math.max(0, Math.sin(t * 9 + i * 0.09 + x)) ** 3 * 3 - 0.5);
          c.drawImage(screen, x + i, y, 2, 31, x + i, y + dy, 2, 31);
        }
      }
      c.globalCompositeOperation = "screen";
      for (const [x, y, r, color] of [
        [1269, 317, 150, "255,155,66"],
        [525, 88, 235, "199,55,255"],
        [880, 425, 115, "255,163,76"],
        [1370, 442, 90, "41,207,255"],
      ] as const) {
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, "rgba(" + color + "," + (0.085 + 0.062 * Math.sin(t * 1.35 + x)) + ")");
        g.addColorStop(1, "transparent");
        c.fillStyle = g;
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
      if (t % 1 < 0.55) {
        c.fillStyle = "#ffd9bc";
        c.fillRect(1561, 250, 3, 8);
      }
    }
    c.restore();
  };
}
