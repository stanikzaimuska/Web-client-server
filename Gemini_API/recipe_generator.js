let { GoogleGenAI, Type} = require('@google/genai')

let genAI = new GoogleGenAI({})

let userInput = 'eggs and broccoli and leftover chicken'

let prompt = `Suggest one recipe that uses these ingredients.
Ingredients: ${userInput}`

genAI.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: prompt,
    config: {
        systemInstruction: 'You are a recipe suggestion bot for a health-conscious, budget-friendly website. Suggest recipes that are low cost but use healthy ingredients',
        responseMimeType : 'application/json', //That line tells Gemini: "Return the response as JSON instead of plain text."
        responseSchema: {
            // overall type of the returned data
            type : Type.OBJECT,
            properties : {
                recipeName : {
                    type : Type.STRING
                },

                ingredients : {
                    type : Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }

                },
                description:{
                    type:Type.STRING

                },
                instructions:{
                    type:Type.ARRAY,
                    items:{
                        type:Type.STRING
                    }
                }
            }

        }

    }







}).then(response => {
    console.log(response.text)
    let recipe = JSON.parse(response.text)
})