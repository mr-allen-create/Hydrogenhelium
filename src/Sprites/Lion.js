// Sprites/Lion.js
(function (global) {
  'use strict';

  const sprite = {
    name: "Lion",
    value: "🦁",
    active: true,
    x: 0,
    y: 0,
    direction: 90
  };

  // Expose globally
  global.sprite = sprite;

  return sprite;
})(window);
