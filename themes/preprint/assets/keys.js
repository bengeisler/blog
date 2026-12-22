// Left and right arrow, or h and l as in Vim: open the previous and next article.
// j and k: scroll down and up, like the arrow keys do by themselves.
// d and u: scroll down and up by half a page. On a Mac also with Ctrl, as in Vim;
// elsewhere Ctrl+D and Ctrl+U belong to the browser.
// gg and G: jump to the top and the bottom.

const siblings = { ArrowLeft: "prev", h: "prev", ArrowRight: "next", l: "next" };
const lines = { j: 1, k: -1 };
const halfPages = { d: 1, u: -1 };
const isMac = navigator.platform.startsWith("Mac");
let lastG = -Infinity; // when g was last pressed, unless another key followed

document.addEventListener("keydown", (event) => {
  const secondG = event.timeStamp - lastG < 1000;
  lastG = -Infinity;

  if (event.defaultPrevented) return;
  if (event.altKey || event.metaKey) return; // browser shortcuts
  if (event.ctrlKey && !(isMac && event.key in halfPages)) return;
  if (event.shiftKey && event.key !== "G") return;
  if (event.target.closest("input, textarea, select, [contenteditable]")) return;

  if (event.key === "G") {
    jump(bottom());
  } else if (event.key === "g") {
    if (event.repeat) return;
    if (secondG) jump(0);
    else lastG = event.timeStamp;
  } else if (event.key in halfPages) {
    event.preventDefault();
    if (event.repeat && gliding) return; // held: one half page after the other
    scroll((halfPages[event.key] * innerHeight) / 2);
  } else if (event.key in lines) {
    scroll(lines[event.key] * (event.repeat ? 40 : 78)); // 78 pixels are three lines
  } else if (event.key in siblings) {
    // Here the arrow keys already move something: a wide code block or table, a zoomed page.
    if (event.repeat || event.target.closest("pre, table") || visualViewport.scale > 1) return;
    document.querySelector(`.siblings a[rel="${siblings[event.key]}"]`)?.click();
  }
});

// Glides to the target. Further key presses move the target, so holding a key scrolls evenly.
let position, target, last;
let gliding = false;

function scroll(distance) {
  if (!gliding) position = target = scrollY;
  target = Math.max(0, Math.min(bottom(), target + distance));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jump(target);
  } else if (!gliding) {
    gliding = true;
    last = performance.now();
    requestAnimationFrame(glide);
  }
}

function jump(to) {
  position = target = to; // also ends a glide
  scrollTo(0, to);
}

function bottom() {
  return document.documentElement.scrollHeight - innerHeight;
}

function glide(now) {
  position += (target - position) * (1 - Math.exp(-Math.max(0, now - last) / 50));
  last = now;
  gliding = Math.abs(target - position) > 0.5;
  scrollTo(0, gliding ? position : target);
  if (gliding) requestAnimationFrame(glide);
}
