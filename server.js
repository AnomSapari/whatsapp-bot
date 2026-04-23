import http from "http";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const server = http.createServer(async (req, res) => {
  if (req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      const params = new URLSearchParams(body);
      const msg = params.get("Body") || "";

      console.log("📩 WA MASUK:", msg);

      try {
        const completion = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `
Kamu adalah customer service profesional.
Jawab dengan sopan, singkat, dan ramah.
Gunakan emoji secukupnya.
              `
            },
            {
              role: "user",
              content: msg
            }
          ]
        });

        const reply = completion.choices[0].message.content;

        res.writeHead(200, { "Content-Type": "text/xml" });
        res.end(`
          <Response>
            <Message>${reply}</Message>
          </Response>
        `);

      } catch (err) {
        console.log(err);

        res.writeHead(200, { "Content-Type": "text/xml" });
        res.end(`
          <Response>
            <Message>Maaf, sistem sedang sibuk 😅</Message>
          </Response>
        `);
      }
    });

  } else {
    res.writeHead(200);
    res.end("BOT AI AKTIF 🚀");
  }
});

server.listen(3000, () => {
  console.log("🚀 Server jalan di 3000");
});