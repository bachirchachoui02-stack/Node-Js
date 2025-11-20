const mongoose = require("mongoose");
const Schema = mongoose.Schema;
 
// define the Schema (the structure of the article)
const invitedSchema = new Schema({
 name : String ,
 mobile : String ,
 age : String ,
 country : String ,
 gender : String,
 email : String

});
 
// Create a model based on that schema for work with it     
const invited = mongoose.model("invited", invitedSchema);


// export the model
module.exports = invited;