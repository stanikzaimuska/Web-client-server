let apodTitle = document.querySelector('#apod_title')
let apodExpalanation = document.querySelector('#apod_explanation')
let apodImage = document.querySelector('#apod_image')
let apodVideo = document.querySelector('#apod_video')
let apodAPIurl = 'https://api.nasa.gov/planetary/apod?api_key=gmqd8Pmq9kqDmzhkh6dMp79rQfzTbhKjzLrcnd6M&date=2026-01-01'
// my API key PfDTLmhHgkqLwr9776Gd8G8LgdfjDfkQqFdNQjN6
// get the API key from the nasa website 

fetch(apodAPIurl) // fwtch means request and get the data // returnes a promise 
// then function is called if the pro,ise is successful
.then( response => { // response is the raw returned data, its bytes that can be changed to json
    return response.json // extracts json from the response 
}) 
// chaining the then() because this new then will reseive the response.json data
.then(data =>{
    console.log(data)
    let title = data.title // the data si returned info, we create a new variable and assign it to the title property in the returned data
    apodTitle.innerHTML = title

    let explanation = data.explanation
    apodExpalanation.innerHTML = explanation

    let mediaType = data.media_type
    let url = data.url

    if (mediaType === image){
        apodImage.src = url
        apodImage.style.display = 'block'

    }
    else if (mediaType === video ){
        apodVideo.src = url
        apodVideo.style.display = 'blcok'
    }
    else{
        alert('Unknown Media Type ')
    }

})
 // this cathc () will be called if there is an error in fetch 
.catch( error => {
    console.log(error) // for developers 
    apodExpalanation.innerHTML = 'Sorry could not fetch the data'
})



