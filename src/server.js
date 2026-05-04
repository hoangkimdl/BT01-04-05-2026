import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from "./route/web";
import connectDB from "./config/configdb";

require('dotenv').config();

let app = express();

// config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

viewEngine(app);
initWebRoutes(app);

connectDB();

// start server on fixed port 8088 (or use PORT env)
const port = parseInt(process.env.PORT, 10) || 8088;

app.listen(port, () => {
    console.log("Backend Nodejs is running on the port : " + port);
});