console.log('Hello World!')

///////////////////////////////////////////////////////////////////

function shout(text){
    let shouty_text = text.toUpperCase() + '!!!'
    return shouty_text
}

console.log(shout('Hello WOrld'))

let message = shout('Hello Web Programers')
console.log(message)

////////////////////////////////////////////////////////////////////

function f_to_c(f){
    let celsius = (f-32) * 5 / 9
    return celsius
}

let Farenhiet_temp = 75
let celesius_temo = f_to_c(Farenhiet_temp)
console.log(celesius_temo. toFixed(2))

////////////////////////////////////////////////////////////////////

function km_to_mile(km, decimal){
    let mile = km * 0.621371
    if (decimal){ // undefined values are considered to be false 
        return mile.toFixed(decimal )
    }
    else {
        return mile
    }
    
}

let Kilometer = 1000 
let miles = km_to_mile(Kilometer, 2)
console.log(miles)

////////////////////////////////////////////////////////////////////

function isMinnesotaZip(code){
    // MN zip codes 55001- 56763
    if (code >= 55001 && code <= 56763){
        return true
    }
    else{
        return false
    }
}

console.log(isMinnesotaZip()) // put the code in 

//////////////////////////////////////////////////////////////////////

function cityState(city, state){
    let address = city + ',' +  state.toUpperCase
    return
}
console.log(cityState()) // type the city and state 

//////////////////////////////////////////////////////////////////////


let age = 35
let citizenship = 9
let stateOfResedence = 'Wisconsin'
let stateToRepresent = 'Minnesota' 

if(age >= 30 &&  citizenship >= 9 && stateOfResedence === stateToRepresent ){
    console.log('you are eligible to become a US senator')
}
else{
    console.log('You are not Eligible')
}