// Clicking a footnote reference opens the note below its paragraph; clicking
// anywhere outside the note closes it.
// After https://martinfowler.com/articles/2024-footnote-rendering.html
// Without this script the references are plain links to the notes at the end.

const opened = new Map(); // reference -> its open note

document.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  if (!getSelection().isCollapsed) return; // selecting text is not a click

  const ref = event.target.closest("a.footnote-ref");
  const source = ref && document.getElementById(decodeURIComponent(ref.hash.slice(1)));
  const wasOpen = opened.has(ref);

  for (const [other, note] of opened) {
    if (!note.contains(event.target)) close(other, note);
  }
  if (!source) return;
  event.preventDefault();
  if (wasOpen) return;

  const note = open(source, Number(ref.textContent));
  place(note, ref);
  opened.set(ref, note);
  ref.setAttribute("aria-expanded", "true");
});

// Safari on iOS sends taps on plain text only to elements that listen for clicks.
document.querySelector("main").addEventListener("click", () => {});

function close(ref, note) {
  note.remove();
  opened.delete(ref);
  ref.setAttribute("aria-expanded", "false");
}

function open(source, number) {
  const item = source.cloneNode(true);
  item.querySelectorAll(".footnote-backref").forEach((e) => e.remove());
  [item, ...item.querySelectorAll("[id]")].forEach((e) => e.removeAttribute("id"));
  const list = document.createElement("ol");
  list.start = number;
  list.append(item);
  const note = document.createElement("aside");
  note.className = "footnote";
  note.setAttribute("role", "note");
  note.append(list);
  return note;
}

function place(note, ref) {
  const block = ref.closest("table") ?? ref.closest("p, li, dt, dd, figure, h2, h3, h4");
  if (block.matches("li, dd")) {
    // Text directly in a list item: stay inside it, above any nested list.
    block.insertBefore(note, block.querySelector(":scope > :is(ul, ol)"));
  } else {
    block.after(note);
  }
}

document.querySelectorAll("a.footnote-ref").forEach((ref) => ref.setAttribute("aria-expanded", "false"));
