let user = {username:'Muska',
            Password:'Fifa', 
            email: 'stanikzaimuska6@gmail.com',
            // nested onjects. one objects can have more objects or arrays inside it
            roles: ['Tech Support', 'communicator', 'dispatch'],
            contact: {
                office : 'RL-M2',
                phone : '919-3588-735',
            }
    
    }

    // two ways you can console items in the object
console.log(user.username)
console.log(user['username'])

let usernameProperty = 'username'
console.log(user[usernameProperty])


// you can chnage the data in your object 
user.username = 'Farhad'

// you can add new thing to the objects 
user.email = 'stanikzaimuska6@gmail.com'

// add a new item to your object 
user.salary = 33000
// add on more item to your roles array in the object 
user.roles.push('server Admin')
// add things to yor nested object
user.contact.location = 'Minneapolis'
console.log(user)




