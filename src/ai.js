// import { HfInference } from '@huggingface/inference'
// //import OpenAI from "openai"

// const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients 
// that a user has and suggests a recipe they could make with 
// some or all of those ingredients. You don't need to use every 
// ingredient they mention in your recipe. The recipe can include 
// additional ingredients they didn't mention, but try not to 
// include too many extra ingredients. Format your response in 
// markdown to make it easier to render to a web page`

// // Make sure you set an environment variable in Scrimba 
// // for VITE_API_TOKEN
// // const hf = new HfInference(import.meta.env.VITE_API_TOKEN)
// // console.log(import.meta.env.VITE_API_TOKEN)

// // export async function getRecipeFromMistral(ingredientsArr) {
// //     const ingredientsString = ingredientsArr.join(", ")
// //     try {
// //         const response = await hf.textGeneration({
// //             model: "tiiuae/falcon-7b-instruct",
// //             inputs: `
// //             ${SYSTEM_PROMPT}
// //             I have ${ingredientsString}. Please give me a recipe you'd recommend I make!
// //             `,
// //             // messages: [
// //             //     { role: "system", content: SYSTEM_PROMPT },
// //             //     { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
// //             // ],
// //             max_tokens: 200,
// //         })
// //         return response.generated_text;
// //     } catch (err) {
// //         console.error(err.message)
// //     }
// // }





// export async function getRecipeFromMistral(ingredientsArr) {
//   const ingredientsString = ingredientsArr.join(", ")

//   try {
//     const response = await fetch(
//       "https://api-inference.huggingface.co/models/google/flan-t5-large",
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           inputs: `Suggest a recipe using: ${ingredientsString}`
//         })
//       }
//     )

//     const data = await response.json()

//     return data[0]?.generated_text || "No recipe generated"

//   } catch (err) {
//     console.error(err)
//   }
// }


import Groq from "groq-sdk";

const groq = new Groq({ 
  apiKey: import.meta.env.VITE_API_TOKEN, 
  dangerouslyAllowBrowser: true 
});

export const getRecipeFromMistral = async (ingredientsArray) => {
  try {
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page"
        },
        {
          role: "user",
          content: `Generate a recipe using these ingredients: ${ingredientsArray.join(", ")}`
        }
      ],
      model: "llama-3.3-70b-versatile",
      // This line is key: it forces the output to be a JSON object
      //response_format: { type: "text" }
    });

    // Parse the string into a real Javascript Object
    return (response.choices[0].message.content);
  } catch (error) {
    console.error("Recipe Fetch Error:", error);
    return null;
  }
};