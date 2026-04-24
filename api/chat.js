import OpenAI from "openai";

export default async function handler(req, res) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    const msg = req.body?.Body || req.body?.message || "";

    console.log("📩 WA MASUK:", msg);
    console.log("🔑 OPENAI:", process.env.OPENAI_API_KEY ? "ADA" : "KOSONG");

    if (!msg) {
      return res.status(200).send(`
        <Response>
          <Message>Pesan kosong 😅 coba kirim lagi ya</Message>
        </Response>
      `);
    }

    let reply = "";

    try {
      const result = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah CS WhatsApp profesional, ramah, singkat, pakai emoji secukupnya 💙",
          },
          {
            role: "user",
            content: msg,
          },
        ],
      });

      reply = result.choices[0].message.content;

    } catch (err) {
      console.log("❌ OPENAI ERROR:", err.message);

      reply = "Maaf kak, sistem sedang sibuk 🤖 coba lagi ya";
    }

    res.setHeader("Content-Type", "text/xml");
    return res.status(200).send(`
      <Response>
        <Message>${reply}</Message>
      </Response>
    `);

  } catch (err) {
    console.log("❌ SYSTEM ERROR:", err.message);

    res.setHeader("Content-Type", "text/xml");
    return res.status(200).send(`
      <Response>
        <Message>Bot sedang gangguan 😅 coba lagi nanti</Message>
      </Response>
    `);
  }
}