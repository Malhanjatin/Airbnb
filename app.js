const express = require("express");
const session= require('express-session');

const path = require("path");
const userRouter = require("./routes/userRoute");
const { hostRouter } = require("./routes/hostRoute");
const authRouter = require("./routes/authRoute");
const { Mongoose, default: mongoose } = require("mongoose");

const app = express();
app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded({ extended: true }));
app.use(session ({
secret:"jatin",
resave:false,
saveUninitialized:true,
}))
app.use((req, res, next) => {
 res.locals.isLoggedIn = req.session.isLoggedIn || false;
  next();
});


app.use(userRouter);
app.use(authRouter);

app.use("/host", (req, res, next) => {
  if (req.session.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});

app.use(hostRouter);

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.render("error",{user:req.session.user});
});

const PORT = 3100;
const Mongo_Url =
  "mongodb+srv://Malhan:Malhan@airbnb.azbwer0.mongodb.net/airbnb?retryWrites=true&w=majority&appName=Airbnb";

mongoose
  .connect(Mongo_Url)
  .then(() => {
    console.log("connected to mongo");
    app.listen(PORT, () => {
      console.log(`server started at ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("error while connection to database", err);
  });
