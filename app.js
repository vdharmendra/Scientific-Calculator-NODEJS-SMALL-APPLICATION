const express = require("express");
const bodyParser = require("body-parser");

const calcRoutes = require("./routes/calcRoutes");

const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

// app.get("/", (req, res) => {
//     res.sendFile(__dirname+"/views/index.ejs");
// });

app.use("/", calcRoutes);

app.listen(3000, () => {
    console.log("Scientific Calculator running on port 3000");
});