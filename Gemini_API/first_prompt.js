let {GoogleGenAI} = require('@google/genai')
// cretae a genai object 
let genAi = new GoogleGenAI ({})

genAi.models.generateContent ({

    model: 'gemini-3.5-flash-lite',
    contents : 'what is an environment variable'

}).then( Response => console.log(Response.text)) // string data can be easily converted to HTML // markdown to HTML 

// doSomething()
//  .then(result => {
//     console.log(result);
// });


