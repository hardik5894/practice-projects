import { context, createAgent, tool } from "langchain";
import "dotenv/config"
import z from "zod";

const getUserLocation = tool((_, config) => {
    const user_id = config.context.user_id;
    //fire database query to get location based on user_id/API
    return user_id === "1" ? "Florida" : "SFO";
},
{
    name: "get_user_location",
    description: "Retrieve user information based on User Id",
    schema: z.object({})
}
);

const getWeather = tool((input) => {
    // ${input.city} - by getting weather - returned sunny
    return 'its sunny in ${input.city}'
},
    {
        name: "get_weather",
        description: "Get the weather for a given city",
        schema: z.object({
            city: z.string()
        })
    }
);

const config = {
    context: { user_id: "1" }
}
// 12, 12->city

const agent = createAgent({
    model: "ollama:qwen2.5:1.5b",
    tools: [getUserLocation, getWeather]
})

const response = await agent.invoke({
    messages: [{ role: "user", content: "What is weather outside?" },
    ]
}, config)

console.log(response);