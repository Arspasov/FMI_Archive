function sendRequest(url, options, successCallback, errorCallback) { 
    var request = new XMLHttpRequest();

    request.onload = function() { 
        let response = JSON.parse(request.responseText);
        
        console.log(response);

        if (request.status === 200) {
            successCallback(response);
        } else {
            errorCallback(response);
        }
    };

    request.open(options.method, url, true);
    request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    request.send(options.data);
}