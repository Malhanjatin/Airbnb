const express= require('express')
const path = require('path')
const homeController = require('../controllers/storeController')
 const userRouter = express.Router()
userRouter.get('/home-list' ,homeController.getHomes);
 userRouter.get('/', homeController.getIndex);

userRouter.get('/home-list/:homeId', homeController.getHomeDetails)
userRouter.get('/bookings', homeController.getBookings);
userRouter.get('/favourite-list', homeController.getFavouriteList);

userRouter.post('/favourite-list',homeController.postAddToFavourites)
userRouter.post('/remove-favourite', homeController.postRemoveFavourite)


module.exports = userRouter;