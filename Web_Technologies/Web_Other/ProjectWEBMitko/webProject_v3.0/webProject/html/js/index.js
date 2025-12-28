let express = require('express');
let socket = require('socket.io');

// App setup
let app = express();
let server = app.listen(1234, () => {
    console.log("listening to requests on port 1234");
});

app.use(express.static('html'));

let io = socket(server);

io.on("connection", function(socket){
    console.log("made socket connection", socket.id);
    
    // change for all clients the cell that has its value changed
    socket.on('changedCellValue', data => {
        io.sockets.emit('changedCellValue', data);
    });

    socket.on('insertColumn', data => {
        io.sockets.emit('insertColumn', data);
    });

    socket.on('insertRow', data => {
        io.sockets.emit('insertRow', data);
    });
});
