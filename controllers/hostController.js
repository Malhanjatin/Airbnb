const Home = require("../models/homeModel");
exports.getAddInfo = (req, res, next) => {
  res.render("edit-home", { editing: false, home: {}, isLoggedIn:req.session.isLoggedIn,user:req.session.user });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
  console.log(homeId, editing);
  Home.findById(homeId).then((home) => {
    if (!home) {
      console.log("home not found");
      return res.redirect("/host/host-home-list");
    }

    res.render("edit-home", { editing: editing, home: home  ,isLoggedIn:req.session.isLoggedIn,user:req.session.user});
  });
};
exports.postAddInfo = (req, res, next) => {
  const { houseName, price, location } = req.body;

  const homes = new Home({
    houseName,
    price,
    location,
  });

  homes
    .save()
    .then(() => {
      console.log("home saved successfully");
      res.redirect("/host/host-home-list");
    })
    .catch((err) => {
      console.log("error while saving home", err);
    });
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location } = req.body;

  Home.findById(id)
    .then((home) => {
      home.houseName = houseName;
      home.price = price;
      home.location = location;
      home
        .save()
        .then((result) => {
          console.log("house updated", result);
        })
        .catch((err) => {
          console.log("error while updating", err);
        });
      res.redirect("/host/host-home-list");
    })
    .catch((err) => {
      console.log("err while finding home", err);
    });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findByIdAndDelete(homeId)
    .then((result) => {
      console.log("Home deleted successfully", result);
      res.redirect("/host/host-home-list");
    })
    .catch((error) => {
      console.log("Error occurred in deleting home:", error);
      res.redirect("/host/host-home-list");
    });
};

exports.getHostHome = (req, res, next) => {
  Home.find().then((homeArray) => {
    res.render("host-home-list", { homeArray,isLoggedIn:req.session.isLoggedIn,user:req.session.user });
  });
};
