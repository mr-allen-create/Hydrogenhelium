(function () {
  'use strict';
    // Register the blocks
     const register = {
      blocks: {
         Motion: function () {
             console.log("Moving...");
         }
      }
   };

    register.blocks.Motion();
})();
