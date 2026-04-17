import axios from "axios";
import { GLM_API_KEY, BASE_URL } from "./config.js";

export async function callGLM(messages, model) {
  try {
    const res = await axios.post(
      BASE_URL,
      {
        model: model,
        messages: messages
      },
      {
        headers: {
          Authorization: `Bearer ${GLM_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.data.choices[0].message;
  } catch (err) {
    console.error("GLM API error:", err.response?.data || err.message);
  }
}