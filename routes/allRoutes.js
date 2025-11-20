const express = require('express')
const router = express.Router()
const Mydata = require("../models/customerSchema");
const Invited = require("../models/invitedSchema");
var moment = require('moment');
const userController = require("../controllers/userController");


router.get("/",userController.a );

router.get("/user/addT.html",userController.g);

router.get("/edit/:id",userController.b);


router.get("/view/:id",userController.c );

// POST Requst


router.post("/search",userController.d );

router.post("/user/addT.html",userController.h);

//Delete Requst
router.delete("/edit/:id" ,userController.e )

router.put("/edit/:id" ,userController.f )


module.exports = router
