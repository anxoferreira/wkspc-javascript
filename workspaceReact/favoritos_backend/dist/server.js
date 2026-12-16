"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const port = 3000;
// API RESTfull
app_1.app.listen(port, () => {
    console.log("El servidor se encendió en el puerto 3000");
});
