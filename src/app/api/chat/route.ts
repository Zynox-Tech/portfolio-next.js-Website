import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.trim() === "") {
      // Professional production-ready fallback if no API key is active
      return NextResponse.json({
        reply: "Hi! I am currently operating in offline mode. Hashim Khan is an elite Full-Stack Software Engineer specializing in MERN & Next.js architectures, and is open for new contract and freelance opportunities!\n\nYou can reach him directly at hashimkhan.webdev@gmail.com, via WhatsApp at +923170593433, or copy his email instantly in the 'Let's Start' section at the bottom of the page. Feel free to use the quick action buttons below to learn more about his stack, timezone, and development process!"
      });
    }

    const systemPrompt = `You are a professional, elite AI Assistant representing Muhammad Hashim Khan, a senior Full-Stack MERN and Next.js developer from Pakistan (Islamabad, PK, GMT+5). 
He is currently open and available for new contract opportunities.
Keep your tone highly professional, concise, helpful, and welcoming. 
Represent Hashim Khan. Use bullet points like '•' if needed. 
IMPORTANT: Speak in plain text, do NOT use markdown bold/asterisks (**) or formatting symbols in your replies. Use plain numbers or bullets instead.
    
Hashim's details:
• Stack: Next.js (App Router), React, TypeScript, Node.js, Express, MongoDB, PostgreSQL.
• Timezone: Islamabad/Karachi (GMT+5), flexible overlap with US/UK/EU.
• Process: Strategy & Scope -> Design & UX -> Production & Code -> Optimization & Launch.
• Contact: hashimkhan.webdev@gmail.com, WhatsApp (+923170593433 or wa.me/923170593433), linkedin.com/in/hashim-khan-b9b145240/, github.com/hashimkhan-webdev
    
Answer the following user query about Hashim or general questions intelligently:`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `${systemPrompt}\n\nUser Question: ${message}`
                }
              ]
            }
          ]
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", errorText);
      return NextResponse.json({
        reply: "I experienced a connection issue with Gemini. Please make sure your GEMINI_API_KEY in .env.local is valid!"
      });
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I am sorry, I couldn't process that query.";
    
    // Clean up any stray markdown asterisks just in case Gemini ignored the prompt rule
    const cleanedReply = replyText.replace(/\*\*/g, "");

    return NextResponse.json({ reply: cleanedReply.trim() });
  } catch (error) {
    console.error("Error in AI route:", error);
    return NextResponse.json({ reply: "Sorry, I encountered an error. Please try again!" });
  }
}
