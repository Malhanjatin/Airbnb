const express = require("express");
const hostRouter = express.Router();
const path = require("path");

//  const {getAddInfo}= require('../controllers/home'); // getAddInfo is named import so we destructured
 const homeController = require("../controllers/hostController")// 

hostRouter.get("/host/add-home", homeController.getAddInfo);
hostRouter.post("/host/add-home", homeController.postAddInfo);
hostRouter.get('/host/host-home-list', homeController.getHostHome);
hostRouter.get('/host/edit-home/:homeId',homeController.getEditHome) 
hostRouter.post('/host/edit-home',homeController.postEditHome )
hostRouter.post('/host/delete-home/:homeId', homeController.postDeleteHome)
exports.hostRouter = hostRouter;

