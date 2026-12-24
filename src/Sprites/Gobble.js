// Sprites/Turkey.js
(function (global) {
  'use strict';

  const sprite = {
    name: "Turkey",
    value: "🦃",
    active: true,
    x: 0,
    y: 0,
    direction: 90
  };

  // Expose globally
  global.sprite = sprite;

  return sprite;
})(window);
