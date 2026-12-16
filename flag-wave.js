(function () {
  "use strict";

  /**
   * Render a realistic fluttering Bangladesh National Flag on #flag-canvas
   * with traveling wind ripples and cloth light/shadow folds.
   */
  function initWavingFlag() {
    const canvas = document.getElementById("flag-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    const width = 520;
    const height = 312;
    const padY = 14;
    const flagW = width;
    const flagH = height - padY * 2;

    canvas.width = width;
    canvas.height = height;

    const offscreen = document.createElement("canvas");
    offscreen.width = flagW;
    offscreen.height = flagH;
    const offCtx = offscreen.getContext("2d");

    // Official 10:6 Bangladesh flag geometry
    offCtx.fillStyle = "#006a4e";
    offCtx.fillRect(0, 0, flagW, flagH);
    offCtx.fillStyle = "#f42a41";
    offCtx.beginPath();
    offCtx.arc(flagW * 0.45, flagH * 0.5, flagW * 0.2, 0, Math.PI * 2);
    offCtx.fill();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function drawFrame(nowMs) {
      const t = prefersReduced ? 0 : nowMs / 1000;
      ctx.clearRect(0, 0, width, height);

      const slice = 2;
      for (let x = 0; x < flagW; x += slice) {
        const u = x / flagW;
        const amp = prefersReduced ? 0 : 3.5 + 8.5 * u;
        const phase = u * 9.5 - t * 3.6;
        const yOffset =
          Math.sin(phase) * amp + Math.sin(u * 16 - t * 5.2) * (amp * 0.28);

        ctx.drawImage(offscreen, x, 0, slice, flagH, x, padY + yOffset, slice, flagH);

        if (!prefersReduced) {
          const shade = Math.cos(phase);
          if (shade > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${(shade * 0.11 * (0.4 + 0.6 * u)).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(0, 0, 0, ${(-shade * 0.18 * (0.4 + 0.6 * u)).toFixed(3)})`;
          }
          ctx.fillRect(x, padY + yOffset, slice, flagH);
        }
      }

      if (!prefersReduced) {
        requestAnimationFrame(drawFrame);
      }
    }

    requestAnimationFrame(drawFrame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWavingFlag);
  } else {
    initWavingFlag();
  }
})();
