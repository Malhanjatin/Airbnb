const session = require("express-session");
const { check, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
exports.getLogin = (req, res, next) => {
  res.render("login", {errors:[], user:req.session.user});
};
exports.getSignup = (req, res, next) => {
    req.session.isLoggedIn = false;
  res.render("signup",
    {
    errors : [],
    oldInput: {firstName:"",lastName:"",email:"",password:"",userType:"", user:{}}
})};

exports.postSignup = [
  check("firstName")
    .trim()
    .isLength({ min: 3 })
    .withMessage("First name is required with min length 3")

    .matches(/^[A-Za-z]+$/)
    .withMessage("First name should contain only alphabets"),
  check("lastName")
    .trim()
    .isLength({ min: 3 })
    .withMessage("Last name is required with min length 3")
    .matches(/^[A-Za-z]+$/)
    .withMessage("First name should contain only alphabets"),
  check("email")
    .isEmail()
    .withMessage("Please enter a valid email address")
    .normalizeEmail(),

  check("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 6 characters long")

    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one number")
    .matches(/[@$!%*?&]/)
    .withMessage("Password must contain at least one special character")
    .trim(),
  check("confirmPassword")
    .trim()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Password confirmation does not match password");
      }
      return true;
    }),
  check("userType")
    .notEmpty()
    .withMessage("User type is required")
    .isIn(["guest", "host"])
    .withMessage("User type must be either user or host"),

  check("terms").custom((value) => {
    if (value !== "on") {
      throw new Error("You must accept the terms and conditions");
    }
    return true;
  }),

  (req, res, next) => {
    const { firstName, lastName, email, password, userType } = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      req.session.isLoggedIn = false;
      return res.status(422).render("signup", {
        errors: errors.array().map((err) => err.msg),
        oldInput: { firstName, lastName, email, password, userType },
        user:{},
      });
    }
    bcrypt.hash(password,12)
     
    .then((hashedPassword)=>{
 const user= new User({firstName,lastName,email ,password:hashedPassword,userType})
    return user.save()
})
  .then(()=>{
 res.redirect("/login");
   }).catch(err=>{
    return res.status(422).render("signup", {
        errors: [err.message] ,
        oldInput: { firstName, lastName, email, password, userType },
        user:{}
   }) 
  })
}
];
exports.postLogin = async  (req, res, next) => {
 const{email,password}= req.body;
 const user=  await User.findOne({email:email})
 if(!user){
    return res.status(422).render('login',{
        errors:["user not found"],
        user:{}
    })
 }

 const isMatch=  await  bcrypt.compare(password,user.password)
 if(!isMatch){
    return res.status(422).render('login',{
       errors:['invalid password'],
       user:{}
    })
 }
  req.session.isLoggedIn = true;
  req.session.user=user;
await req.session.save();
  // req.isLoggedIn= true;    /// fails becuase it forgets in next request that
  res.redirect("/");
};
exports.postLogout = (req, res, next) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};
