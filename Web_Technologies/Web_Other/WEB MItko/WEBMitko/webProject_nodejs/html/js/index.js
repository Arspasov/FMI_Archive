let express = require('express');
let socket = require('socket.io');
const bodyParser = require("body-parser");

// App setup
let app = express();
let server = app.listen(1234, () => {
    console.log("listening to requests on port 1234");
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(express.static('html'));

app.get('*', function (req, res) {
    res.sendFile(path.join(__dirname, '/register.html'));
});

app.post('/register.php', function (req, res) {
    var num = req.body.value;
    console.log(num);
    runner.exec()
});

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

    socket.on('changedCellCSS', data => {
        console.log(data.id);
        io.sockets.emit('changedCellCSS', data);
    });
});
