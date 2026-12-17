import { createAgent, tool } from "langchain";
import "dotenv/config"
import z from "zod";
import { ChatGroq } from "@langchain/groq";
import process from "node:process";

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "llama-3.3-70b-versatile",
    temperature: 0,
})

//20-30 {city : "Newyork"}
const getWeather = tool((input) => {
    // ${input.city} - by getting weather - returned sunny
    return `It's sunny in ${input.city}`;
},
    {
        name: "get_weather",
        description: "Get the weather for a given city",
        schema: z.object({
            city: z.string()
        })
    }
);

const getTime = tool( (input)=>{
    return `The current time in ${input.city} is 3:00 PM`;
},
    {
        name : "get_time",
        description : "Get current time for a given city",
        schema : z.object({
            city : z.string()
        })
    }
)

const agent = createAgent({
    model,
    tools: [getWeather,getTime]
},
);

const response = await agent.invoke({
    // messages: [{ role: "user", content: "What is weather in newyork" }]
    // messages: [{ role: "user", content: "What is time in newyork" }]
    messages: [{ role: "user", content: "What is weather & time in newyork" }]
});

console.log(response);
// const longMessage = response.messages[response.messages.length - 1].content
// console.log(longMessage);