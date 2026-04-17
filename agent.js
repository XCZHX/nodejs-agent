import { callGLM } from "./glm.js";
import { getTime } from "./tools.js";
import { createMCPClient } from "./mcpClient.js";

let mcpClient;

export async function init() {
    mcpClient = await createMCPClient();
}

function findTwoNumbers(str) {
  // 使用正则表达式匹配所有数字（包括小数和负数）
  const regex = /-?\d+\.?\d*/g;
  const matches = str.match(regex);
  
  // 如果没有找到数字或只找到一个数字
  if (!matches || matches.length < 2) {
    return null; // 或者返回 [] 或抛出错误，根据需要调整
  }
  
  // 返回前两个数字（转换为数字类型）
  return [parseFloat(matches[0]), parseFloat(matches[1])];
}

export async function runAgent(userInput, model) {

    if(userInput.includes("加") || userInput.includes("+")){
        const result = await mcpClient.callTool({
            name: "add",
            arguments: {
                a: findTwoNumbers(userInput)[0],
                b: findTwoNumbers(userInput)[1],
            }
        });
        // console.log(result);
        return result.content[0].text;
    }

    if(userInput.includes("时间")){
        return "当前时间: " + getTime();
    }

    const messages = [
        {
            role: "system",
            content: "你是一个有帮助的AI助手"
        },
        {
            role: "user",
            content: userInput
        }
    ];

  const response = await callGLM(messages, model);
  return response.content;
}