(function () {
  'use strict';

  // Register the blocks
  const register = {
    id: Math.random().toString(36).slice(2, 9),
    blocks: {
      Motion: function () {
        console.log("Moving...");
      }
    }
  };

  register.blocks.Motion();
})();
