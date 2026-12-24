(function () {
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

  // Register the blocks
  const register = {
    id: getUniqueId(),
    blocks: {
      Motion: function () {
        console.log("Moving...");
      }
    }
  };

  register.blocks.Motion();

    const @motion = {
      
       }
})();
