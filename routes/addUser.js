const express = require('express')
const router = express.Router()
const Mydata = require("../models/customerSchema");
const Invited = require("../models/invitedSchema");
var moment = require('moment');
const userController = require("../controllers/userController");


router.get("/user/add.html", userController.i);

router.post("/user/add.html",userController.j );

module.exports = router ;