/* Prototype only: adds a Page picker to the bottom-left prototype bar, and a handle to drag the bar around */
(() => {
  const PAGES = [["Homepage", "homepage"], ["Category landing", "clp"], ["Product listing", "plp"], ["Product detail", "pdp"]];
  const here = location.pathname.split("/").filter(s => s && s !== "index.html").pop();
  let bar = document.querySelector(".proto");
  if (!bar) { bar = document.createElement("div"); bar.className = "proto"; document.body.appendChild(bar); }
  const f = document.createElement("label");
  f.className = "proto-field";
  f.innerHTML = `<span>Page</span><select aria-label="Page">${PAGES.map(([n, k]) => `<option value="${k}" ${k === here ? "selected" : ""}>${n}</option>`).join("")}</select>`;
  bar.prepend(f);
  f.querySelector("select").addEventListener("change", e => { location.href = `../${e.target.value}/`; });

  /* Drag handle. Phones: the bar spans the width, so it only moves up and down. */
  const grip = document.createElement("button");
  grip.type = "button"; grip.className = "proto-grip";
  grip.setAttribute("aria-label", "Move prototype controls");
  grip.innerHTML = `<svg viewBox="0 0 6 14" aria-hidden="true">${[0, 5, 10].map(y => `<rect x="0" y="${y}" width="2" height="2"/><rect x="4" y="${y}" width="2" height="2"/>`).join("")}</svg>`;
  bar.prepend(grip);

  const KEY = "protoBarPos", phone = matchMedia("(max-width: 600px)");
  const place = (x, y) => {
    const r = bar.getBoundingClientRect(), m = 6;
    y = Math.min(Math.max(m, y), innerHeight - r.height - m);
    bar.classList.add("is-placed");
    bar.style.top = `${y}px`;
    if (!phone.matches) { x = Math.min(Math.max(m, x), innerWidth - r.width - m); bar.style.left = `${x}px`; }
    else bar.style.left = "";
    return { x, y };
  };
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (saved) place(saved.x, saved.y);
  addEventListener("resize", () => { if (bar.classList.contains("is-placed")) { const r = bar.getBoundingClientRect(); place(r.left, r.top); } });

  grip.addEventListener("pointerdown", e => {
    e.preventDefault();
    const r = bar.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    grip.setPointerCapture(e.pointerId);
    bar.classList.add("is-dragging");
    const move = ev => { saved = place(ev.clientX - dx, ev.clientY - dy); };
    const up = () => {
      bar.classList.remove("is-dragging");
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      grip.removeEventListener("pointercancel", up);
      if (saved) try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
    grip.addEventListener("pointercancel", up);
  });
  /* Double-click the handle to put the bar back in the corner */
  grip.addEventListener("dblclick", () => {
    saved = null; try { localStorage.removeItem(KEY); } catch (e) {}
    bar.classList.remove("is-placed"); bar.style.top = bar.style.left = "";
  });
})();
