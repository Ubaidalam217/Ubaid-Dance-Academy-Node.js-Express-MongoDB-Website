const express = require("express");
const path = require("path");
const app = express();
const port = 80;
const bodyparser = require("body-parser");
const mongoose = require("mongoose");
main().catch((err) => console.log(err));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/contactDance");
}

//Define Mongoose schema
const contactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  desc: String,
});

const contact = mongoose.model("Contact", contactSchema);

//EXPRESS SPECIFIC STUFF
app.use("/static", express.static("static")); //for serving static files
app.use(express.urlencoded());

//PUG SPECIFI STUFF
app.set("view engine", "pug"); //set the templete engine as pub
app.set("views", path.join(__dirname, "views")); //set the view directory

//Endpoint
app.get("/", (req, res) => {
  const params = {};
  res.status(200).render("home.pug", params);
});
app.get("/contact", (req, res) => {
  const params = {};
  res.status(200).render("contact.pug", params);
});
app.post("/contact", (req, res) => {
  const myData = new contact(req.body);
  myData
    .save()
    .then(() => {
      res.send("this item has been saved to the database");
    })
    .catch(() => {
      res.status(400).send("Item is not save to the database");
    });
  // res.status(200).render("contact.pug");
});

//START THE SERVER
app.listen(port, () => {
  console.log(`this application start sucessfull on port ${port}`);
});
