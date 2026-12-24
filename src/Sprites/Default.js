// Sprites/Default.js
(function (global) {
  'use strict';

  const sprite = {
    value: "🐈",
    active: true,
    x: 0,
    y: 0,
    direction: 90
  };

  // Expose globally so Movesteps.js can receive it as an argument
  global.sprite = sprite;

  return sprite;
})(window);

