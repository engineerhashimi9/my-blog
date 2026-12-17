/**
 * About page — typing animation for terminal pill
 */
(function () {
  "use strict";

  const typingEl = document.getElementById("aboutTypingText");
  if (!typingEl) return;

  const TYPING_LINES = [
    "whoami -> engineerhashimi9",
    "focus: AI Engineering & Python Backends",
    "stack: Django · FastAPI · Flutter · ML",
  ];

  function initTyping() {
    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = TYPING_LINES[lineIndex];

      if (!deleting) {
        typingEl.textContent = current.slice(0, charIndex + 1);
        charIndex += 1;

        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 65);
      } else {
        typingEl.textContent = current.slice(0, charIndex - 1);
        charIndex -= 1;

        if (charIndex === 0) {
          deleting = false;
          lineIndex = (lineIndex + 1) % TYPING_LINES.length;
          setTimeout(tick, 450);
          return;
        }
        setTimeout(tick, 35);
      }
    }

    tick();
  }

  document.addEventListener("DOMContentLoaded", initTyping);
})();
