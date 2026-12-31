'use strict';

GTK.input = (function () {
  const down = new Set();
  const pressed = new Set();
  const map = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    ShiftLeft: 'run', ShiftRight: 'run',
    KeyE: 'act', Space: 'act', Enter: 'act',
    Tab: 'tab',
    KeyJ: 'journal', Escape: 'journal',
    KeyP: 'phone',
    KeyM: 'menu',
  };

  window.addEventListener('keydown', (e) => {
    const a = map[e.code];
    if (!a) return;
    e.preventDefault();
    if (!down.has(a)) pressed.add(a);
    down.add(a);
  });
  window.addEventListener('keyup', (e) => {
    const a = map[e.code];
    if (a) down.delete(a);
  });
  window.addEventListener('blur', () => down.clear());

  return {
    held(a) { return down.has(a); },
    // True once per key press.
    consume(a) {
      const r = pressed.has(a);
      pressed.delete(a);
      return r;
    },
    axis() {
      return {
        x: (down.has('right') ? 1 : 0) - (down.has('left') ? 1 : 0),
        y: (down.has('down') ? 1 : 0) - (down.has('up') ? 1 : 0),
      };
    },
    // Virtual input for touch controls: hold or release an action, or tap it once.
    set(a, on) {
      if (on) { if (!down.has(a)) pressed.add(a); down.add(a); } else down.delete(a);
    },
    tap(a) { pressed.add(a); },
    endFrame() { pressed.clear(); },
  };
})();
