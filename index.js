const express = require("express");
const dbConnect = require("./app/config/dbConfig");
const userRouter = require("./app/routers/userRouter");
const productRouter = require("./app/routers/productRouter");
const aggRouter = require("./app/routers/aggRouter");
const ejsRouter = require("./app/routers/ejsRouter");
require("dotenv").config();

const app = express();
dbConnect();

//views
app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//router
app.use("api/", userRouter);
app.use("api/", productRouter);
app.use("api/", aggRouter);
app.use(ejsRouter);

const port = 3014;

app.listen(port, () => console.log(`running on - ${port}`));
