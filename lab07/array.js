let birds = ['Robin', 'Owl', 'Eagle']

// add an item to an index and the ones in between will be undefined 
birds[5]= 'Morgh'
// you can change the index value of an array 
birds[0]= "Khar"
// add elements to the end of an array 
birds.push('Pishak')
// add elements to the beggining of an array 
birds.upshift('babaw')
// remove data from the beggining  
let firstBird = birds.shift()
console.log(firstBird)
// remove elements from the end of the array 
 let lastBird = birds.pop()
 console.log(lastBird)
 // reversing an Array 
 birds.reverse()
 // sort the array 
 birds.sort()
 // length, gives the length of an array
 let theNumberOFBirds = birds.length
 // check if something is in the array. if found it will bring the index, if not it will bring undefined index
 console.log(birds.indexoOF('Morgh'))
 // includes does the same thing 
 if (birds.includes('Morgh')){
    console.log('Morgh is in the Birds list')
 }
// join connects toghter all of he things in an array with a string  defauls is a ,
console.log(birds.join())
// if you want other than , then 
console.log(birds.join(' * '))
// legnth of each item in the array 
birds.forEach(function(object){
    console.log(object.length)
})




// create a new array from the birds objects name length 
// get the names from the birds array, take the lenght of the objects, push it to the new empty array 
let nameLegnthOfBirds =[]
birds.forEach(function(object){
    let lenght = object.length
    nameLegnthOfBirds.push(lenght)
})
console.log(nameLegnthOfBirds)
console.log(birds)









birds.forEach(function(object, index){
    // this function will work for each of the objects in the array 
    // for printing index gice the function an othere argument and print it in our console 
    console.log(index,object.toUpperCase())
})

// Traditional loop
// x=0 means the loop counter is starting from the first index. x is a loop counter 
// x<birds.lenght means to count the lopp until it is the lenght of the array 
// tell the loop counter (x) how to count. x=x+1, increate x by one every time, the short form is x++

for (let x = 0 ; x< birds.length; x++){
    let object = birds[x]
    // to print the index, just cosole.log the x 
    console.log(x,object)
}

// string properties 
let text = 'muska is me, i am muska, muska is a girl'
// replace the first instance
let replaced = text.replace('muska', 'Muska')
console.log(replaced)
let gReplaced = text.replace(/muska/g, 'Muska')
// global replace across the text every where 
console.log(gReplaced)