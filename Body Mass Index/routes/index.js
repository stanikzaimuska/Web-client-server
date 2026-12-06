const express = require('express')
const router = express.Router()

// Home page: shows the form
router.get('/', function (req, res) {
    res.render('index')
})

// Calculate page: reads height and weight from the URL
router.get('/calculate', function (req, res) {
    // Turn the text from the URL into numbers
    const height = parseFloat(req.query.height)
    const weight = parseFloat(req.query.weight)

    // If the numbers are missing, not numbers, or 0 or less, show an error
    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        return res.render('error', {
            message: 'Please enter a valid height and weight. Both must be numbers greater than 0.'
        })
    }

    // Calculate BMI and keep two decimal places
    const bmi = (weight / (height * height)).toFixed(2)

    // Show the result page
    res.render('result', { bmi: bmi })
})

module.exports = router