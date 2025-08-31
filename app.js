// --- Segédek ---
const $ = (sel, root=document) => root.querySelector(sel);
const el = (tag, props={}) => Object.assign(document.createElement(tag), props);

// --- Állapot + mentés ---
const KEY = "todos_v1";
let todos = load();

function save(){ localStorage.setItem(KEY, JSON.stringify(todos)); render(); }
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) ?? []; } catch { return []; } }

// --- DOM ---
const form = $("#form");
const input = $("#task");
const addBtn = $("#addBtn");
const list = $("#list");
const count = $("#count");
const clearAll = $("#clearAll");
const clearDone = $("#clearDone");

// --- Események ---
form.addEventListener("submit", e => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  todos.push({ id: crypto.randomUUID?.() || Date.now().toString(36), title, done:false });
  input.value = "";
  input.focus();
  save();
});

input.addEventListener("input", () => {
  addBtn.setAttribute("aria-disabled", input.value.trim() ? "false" : "true");
});

list.addEventListener("click", e => {
  const li = e.target.closest(".item");
  if (!li) return;
  const id = li.dataset.id;
  if (e.target.matches('input[type="checkbox"]')) {
    const t = todos.find(t => t.id === id); t.done = e.target.checked; save();
  }
  if (e.target.matches('.del')) {
    todos = todos.filter(t => t.id !== id); save();
  }
});

clearAll.addEventListener("click", () => {
  if (confirm("Biztosan törlöd az összes feladatot?")) { todos = []; save(); }
});
clearDone.addEventListener("click", () => {
  todos = todos.filter(t => !t.done); save();
});

// --- Render ---
function render(){
  list.innerHTML = "";
  for (const t of todos){
    const li = el("li", { className: "item" }); li.dataset.id = t.id;
    const cb = el("input", { type:"checkbox", checked: t.done });
    const span = el("span", { className: "title", textContent: t.title });
    const del = el("button", { className: "del danger", textContent: "X" });
    if (t.done) li.classList.add("done");
    li.append(cb, span, del);
    list.append(li);
  }
  count.textContent = todos.length;
}

// --- Init ---
render();
addBtn.setAttribute("aria-disabled", "true");
input.focus();