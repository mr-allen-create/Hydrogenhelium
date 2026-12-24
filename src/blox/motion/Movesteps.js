// Movesteps.js
(function (sprite) {
  'use strict';

  const usedIds = new Set();

  function getUniqueId() {
    let id;
    do {
      id = Math.random().toString(36).slice(2, 9);
    } while (usedIds.has(id));

    usedIds.add(id);
    return id;
  }

  // Register the Motion block (defaults to 10 steps)
  const register = {
    id: getUniqueId(),
    blocks: {
      Motion: function (steps = 10) {
        if (!sprite) {
          console.warn('Movesteps.js: No sprite argument provided.');
          return;
        }

        // Ensure default coordinates & Scratch direction (90 = facing right)
        sprite.x = sprite.x ?? 0;
        sprite.y = sprite.y ?? 0;
        sprite.direction = sprite.direction ?? 90;

        // Convert Scratch compass degrees to standard radians
        const radians = ((90 - sprite.direction) * Math.PI) / 180;

        // Calculate new X and Y coordinates
        sprite.x += steps * Math.cos(radians);
        sprite.y += steps * Math.sin(radians);

        return { x: sprite.x, y: sprite.y };
      }
    }
  };

  // Motion block interface
  const motion = {
    id: register.id,
    moveSteps: function (steps = 10) {
      return register.blocks.Motion(steps);
    }
  };

  // Run default 10 steps on load
  motion.moveSteps();

  // Expose motion block globally so other scripts/blocks can trigger it
  window.motion = motion;

})(window.sprite);
