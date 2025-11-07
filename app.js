const express = require('express');
const app = express()

// const mongoose = require('mongoose');
// const dbURI = 'mongodb://0.0.0.0/notes'
// mongoose.connect(dbURI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// })
//     .then(() => console.log('Connected to MongoDB'))
//     .catch(err => console.error('Error connecting to MongoDB:', err));


// const notesModel = require("./models/notes");
// const userModel = require("./models/User");

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.set('view engine', 'ejs')


app.get('/', (req, res) => {
    res.render('index')
})

app.get('/notes/new', (req, res) => {
    res.render('newnote')
})

app.listen(3000)

console.log("app is running on http://localhost:3000")