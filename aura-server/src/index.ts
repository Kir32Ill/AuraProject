import express, { Request, Response } from 'express';
import cors from 'cors';
import Groq from 'groq-sdk';
import * as dotenv from 'dotenv'
dotenv.config()
const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY 
});

app.post('/api/analyze-focus', async (req: Request, res: Response) => {
  const { x, y } = req.body;
  console.log(`\n--- New Calibration ---`);
  console.log(`Input: X=${x}, Y=${y}`);

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are Aura, an emotional intelligence agent for the Personal Health Operating System (PHOS). 
          Interpret spatial data: X is Energy (Lethargic to Hyperactive), Y is Focus (Scattered to Laser-flow).
          
          TASK:
          1. Identify the mental state.
          2. Provide 1 sentence of actionable, empathetic advice.
          3. DO NOT use numbers or axis names in your advice.
          
          RESPONSE FORMAT (STRICT JSON):
          {
            "sessionType": "State Name",
            "aiInsight": "Your advice here",
            "color": "#HEXCODE"
          }`
        },
        {
          role: 'user',
          content: `Coordinates: X=${x}, Y=${y}.`
        }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    const content = chatCompletion.choices[0]?.message?.content || '{}';
    const aiData = JSON.parse(content);

    console.log("AI result:", aiData.sessionType);

    res.json({
      ...aiData,
      x,
      y
    });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({
      sessionType: "Calibration",
      aiInsight: "Sensing interrupted. Please try again.",
      color: "#6366f1"
    });
  }
});

const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
  ✅ Aura Server is LIVE
  URL: http://192.168.78.173:${PORT}
  `);
});