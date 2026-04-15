const express = require('express')
const ejs = require('ejs')
const app = express();
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const userRoute = require("./routes/user.route");
const cors = require('cors')
dotenv.config();

const port = process.env.PORT
const URI = process.env.MONGODB_URI
// const users = []


app.use(cors())
app.set("view engine", "ejs")
app.use(express.json());
app.use(express.urlencoded({extended: true}))

mongoose.connect(URI)
.then(() => {
  console.log('Connected to MongoDB');
  
})
.catch((err) => {
  console.log('Error connecting to MongoDB', err);
  
})


app.listen(port, () => {
  console.log(`I am running on port ${port}`);
  // console.log(`I will be the best I can be at this`);
  console.log('I am Temiloluwa Oluwalayomi');
})

app.use("/user", userRoute)