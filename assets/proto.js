/* Prototype only: adds a Page picker to the bottom-left prototype bar */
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
})();
