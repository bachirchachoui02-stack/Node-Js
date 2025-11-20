const Mydata = require("../models/customerSchema");
const Invited = require("../models/invitedSchema");
var moment = require('moment');




const a = (req, res) => {
  // result ==> array of objects
  console.log("--------------------------------------------")
  Mydata.find()
    .then((result) => { 
      res.render("index", {arr: result , moment : moment});
    })
    .catch((err) => {
      console.log(err);
    });

  
}

const b = (req, res) => {
  Mydata.findById(req.params.id).then((result) =>{
     res.render("user/edit" , {obj : result});
  }).catch((err) =>{
    console.log(err);
  })
}
const c = (req, res) => {
  
  Mydata.findById(req.params.id).then((result) =>{
    res.render("user/view" , {obj : result , moment : moment});
  }).catch((err) => {
    console.log(err);
  });
  
  
}
const d = (req, res) => {

  const searchText = req.body.search.trim();
 Mydata.find({$or : [{lastName : searchText} , {firstName : searchText}]}).then((result) =>{
  console.log(result);
   res.render("user/search" , {obj : result});
 }).catch((err) =>{
  console.log(err);
});
}

const e = (req , res) =>{
  Mydata.findByIdAndDelete(req.params.id).then(()=>{
     res.redirect("/");
  }).catch((err) =>{
   console.log(err)
  });
  
}
const f = (req , res) =>{
 
  Mydata.findByIdAndUpdate(req.params.id , req.body).then(()=>{
    res.redirect("/");
  }).catch((err) =>{
    console.log(err); 
  })
}
const g = (req, res) => {
  res.render("user/addT");
}
const h = (req, res) => {
  const user = new Invited(req.body);
  user
    .save()
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
}
const i = (req, res) => {
  res.render("user/add");
}
const j = (req, res) => {
 Mydata.create(req.body).then(()=>{
  res.redirect("/")
 }).catch((err)=>{
   console.log(err);
 })
}

module.exports = {a , b , c , d , e , f , g , h , i , j};   