let animals = ['khar', 'sage', 'pishak']


// classic call back function 
animals.forEach(function(animal, index){
    console.log(animal, index)
})

// arrow notation function 
animals.forEach((animal, index) =>{
    console.log(animal, index)
})
// we can make it more consise too 
animals.forEach((animal, index) => console.log(animal, index) )

// if you have just one parameter and one line of code you can also do this 

animals.forEach( animal => console.log(animal))