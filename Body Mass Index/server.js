// Load the libraries we need
const express = require('express')
const path = require('path')

// Load our routes file
const indexRouter = require('./routes/index')

// Create the app
const app = express()

// Tell the app to use Handlebars for the pages
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')

// Let the app use files from the public folder (for the CSS)
app.use(express.static(path.join(__dirname, 'public')))

// Use our routes
app.use('/', indexRouter)

// Start the server
app.listen(3000, function () {
    console.log('Server running at http://127.0.0.1:3000')
})