let promise = new Promise(function(resolve, reject) {

    setTimeout(function() {
        resolve("Data Loaded");
    }, 2000);

});

promise.then(function(result) {
    console.log(result);

}).catch(function(error) {
    console.log("Error:", error);
});