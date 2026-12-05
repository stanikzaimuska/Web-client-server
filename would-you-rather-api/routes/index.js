// importing the express library 
const express = require('express')
// Create a router object: a mini app that holds a group of related routes
const router = express.Router()
// import the random WYR questions 
const randomWYRQuestion = require('../model/wyr-questions')



// create a router that handles the home page 

router.get('/', function( req, res, next ){
    res.send('Place holder for home page')
})





// router handling the would you rather question page 

router.get('/wyr', function( req, res, next ){
    // create a new json onject 
    //const wyr = {
    //    'question':'Live in a circle house or triangle house',
    //    'answer1' : 'Circle house',
    //    'answer2' : ' Triangle house'
    // }
    
    const wyr = randomWYRQuestion()
    res.json(wyr) // sends json data instead of html or hbs 
})

module.exports= router