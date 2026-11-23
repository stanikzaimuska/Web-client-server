let weatherUrl = 'https://api.weather.gov/gridpoints/MPX/116,72/forecast'

let weatherTable = document.querySelector('#weather-forecast')

fetch(weatherUrl)
.then(response => response.json()) // shorter version 


.then(weatherJson => {
    console.log(weatherJson)
    // instead of writing all the code in here, we add a function here and define it outside of here
    displayWeatherTable(weatherJson)
})


.catch(error => {
    console.log(error)
    alert('sorry, could not get weather forcast')
})



function displayWeatherTable (weatherJson){

    //console.log(weatherJson) 
    // properties and periods are the returned from our weather forcast 
    let forCastArray = weatherJson.properties.periods
    console.log(forCastArray)

    forCastArray.forEach( frocastPeriodData => {

        // we will create the table rows here 
        let tableRow = document.createElement('tr')

        
// is the day name 

        console.log(frocastPeriodData) // this take individuale items inside the forcast array and prints it out 
        // console.log(forcastPeriodData.name) will show the names of the days only in the returned data 
        let periodName = frocastPeriodData.name 
        console.log(periodName)
        // create the data which goes inside the table row 
        let periodNameTableData = document.createElement('td')
        periodNameTableData.innerHTML= periodName
        // now send this data to the rows that we created 
        tableRow.appendChild(periodNameTableData)

// temprature 

        let temprature = frocastPeriodData.temperature
        let tempratureUnit = frocastPeriodData.temperatureUnit
        let tempratureTableData = document.createElement('td')
        tempratureTableData.innerHTML = temprature + ' ' + tempratureUnit
        tableRow.appendChild(tempratureTableData)


// Icon 

        let weatherIconSource = frocastPeriodData.icon
        let weatherTableIconData = document.createElement('td')
        let weatherIconImage = document.createElement('img')
        weatherIconImage.src = weatherIconSource
        weatherTableIconData.appendChild(weatherIconImage)
        tableRow.appendChild(weatherTableIconData)

// description 
         
        let weatherDescription = frocastPeriodData.detailedForecast
        let weatherDescriptionTableData = document.createElement('td')
        weatherDescriptionTableData.innerHTML= weatherDescription
        tableRow.appendChild(weatherDescriptionTableData)

// wind 
        
        let windSpeed = frocastPeriodData.windSpeed;
        let windDirection = frocastPeriodData.windDirection;
        let windTableData = document.createElement('td');
        windTableData.textContent = windSpeed + ' ' + windDirection
        tableRow.appendChild(windTableData);


         // now send this table row to the our HTML table with all the new td data in it 
         weatherTable.append(tableRow)
        
    });



}