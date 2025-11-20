const express = require('express')
const app = express()
const port = process.env.PORT || 3001;
const mongoose = require('mongoose');
app.set('view engine', 'ejs') 
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }));

var methodOverride = require('method-override')
app.use(methodOverride('_method'))

const allRoutes = require('./routes/allRoutes');
const addUserRoutes = require('./routes/addUser');

mongoose
.connect('mongodb+srv://seif:ojqRizeUlG81FpvB@cluster0.vo55w6l.mongodb.net/?appName=Cluster0')
.then(() => {app.listen(port, () => {
  console.log(`http://localhost:${port}/`)
});
})
.catch(() => {
  console.log(err);
});

// ...

app.use(allRoutes);
app.use(addUserRoutes);


