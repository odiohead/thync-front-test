self.onmessage = function( e ) {
    setInterval(function() {
        postMessage({'now': new Date()})
    }, e.data);
};