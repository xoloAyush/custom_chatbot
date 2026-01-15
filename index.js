import readline from "node:readline/promises";


import { MessagesAnnotation, StateGraph, START, END } from "@langchain/langgraph";
import { ChatGroq } from "@langchain/groq"

// 1. define node function
// 2. build the graph
// 3. compile and involve the graph

const llm = new ChatGroq({
    model: "openai/gpt-oss-20b",
    temperature: 0,
    // maxTokens: undefined,
    maxTokens: 1024,
    maxRetries: 2,
    // other params...
})

const mockLlm = async(state) => {
//   return { messages: [{ role: "ai", content: "hello world" }] };  

    console.log("🧠 Thinking...");
  const response = await llm.invoke(state.messages);
  return { messages: [...state.messages, response] };
};

const graph = new StateGraph(MessagesAnnotation)
  .addNode("mock_llm", mockLlm)
  .addEdge(START, "mock_llm")
  .addEdge("mock_llm", END)
  .compile();

// ----------------------------
async function chat(){

    const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
console.log("🤖 Custom ChatBot started. Type 'exit' or 'bye' to quit.\n");

    while(true){

    const userInput = await rl.question("You: ")

    if(userInput === "bye" || userInput === "exit"){
        
        rl.close();           // close readline
      process.exit(0);      // terminate terminal process
    }

    const bot = await graph.invoke({ messages: [{ role: "user", content: userInput }] });

    console.log("")
    // console.log('You said: ', userInput)
    console.log('Bot: ', bot.messages[1].content)

    console.log("")
    }
}

chat()