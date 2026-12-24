// Sprites/Dolphin.js
(function (global) {
  'use strict';

  const sprite = {
    name: "Dolphin",
    value: "🐬",
    active: true,
    x: 0,
    y: 0,
    direction: 90
  };

  // Expose globally (or store in a sprites map)
  global.sprite = sprite;

  return sprite;
})(window);
