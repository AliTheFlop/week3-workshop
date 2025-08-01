// required packages
var express = require("express");
var app = express();
var http = require("http").Server(app);
app.use(express.static(__dirname + "/www"));

// middleware to let us access req.body when we try to login
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// routes /login and /account

require("./routes/loginRoute.js").route(app);

// the server itself
let server = http.listen(3000, function () {
    let host = server.address().address;
    let port = server.address().port;
    console.log("My first express server");
    console.log("Listening on: " + host + " port: " + port);
});
