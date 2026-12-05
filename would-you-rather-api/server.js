// importing express and route directory 
const express = require('express')
const indexRouter = require('./routes/index')

// making new web application 
const app = express()

// send everything to the index router ot be handled 
app.use('/' , indexRouter)

//Start the Express server on the port from the environment (or 3000 if not set)
// and save the server object in `server`. The callback runs once it's listening.
const server = app.listen(process.env.port || 3000, function(){
console.log('server is running on port', server.address().port)

})

