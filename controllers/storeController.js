const Home = require("../models/homeModel");
const User = require("../models/userModel");

exports.getIndex = (req, res, next) => {
  console.log("session detail", req.session);
  Home.find()
    .then((homeArray) => {
      res.render("index", {
        homeArray,
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user,
      });
    })
    .catch((err) => console.log(err));
};

exports.getHomes = (req, res, next) => {
  Home.find()
    .then((homeArray) => {
      res.render("Welcome", {
        homeArray,
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user,
      });
    })
    .catch((err) => console.log(err));
};

exports.getBookings = (req, res, next) => {
  res.render("booking");
};

exports.getFavouriteList = async (req, res, next) => {
  const userId = req.session.user._id;
  const user = await User.findById(userId).populate("favourites");
  res.render("favourite-list", {
    favHomes: user.favourites,
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

exports.postAddToFavourites = async (req, res, next) => {
  const homeId = req.body.id;

  const userId = req.session.user._id;

  const user = await User.findById(userId);
  if (!user.favourites.includes(homeId)) {
    user.favourites.push(homeId);
    await user.save();
  }
  res.redirect("/favourite-list");
}; // Fixed missing closing brace

exports.postRemoveFavourite = async (req, res, next) => {
  const homeId = req.body.id;

  const userId = req.session.user._id;
  const user = await User.findById(userId);
  if (user.favourites.includes(homeId)) {
    user.favourites = user.favourites.filter((fav) => fav != homeId);
    await user.save();
  }
  res.redirect("/favourite-list");
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId)
    .then((home) => {
      if (!home) {
        return res.redirect("/home-list");
      }
      res.render("home-details", {
        home: home,
        user: req.session.user,
        isLoggedIn: req.session.isLoggedIn,
      });
    })
    .catch((err) => console.log(err));
};
