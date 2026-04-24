import OpenAI from "openai";

export default async function handler(req, res) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    const msg = req.body?.Body || req.body?.message || "";

    console.log("📩 WA:", msg);
    console.log("ENV CHECK:", process.env.OPENAI_API_KEY ? "ADA" : "KOSONG");

    if (!msg) {
      return res.status(200).send(`
        <Response>
          <Message>Pesan kosong kak 😅</Message>
        </Response>
      `);
    }

    const result = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Kamu CS WhatsApp profesional, ramah, singkat, pakai emoji elegan 💙",
        },
        { role: "user", content: msg },
      ],
    });

    const reply = result.choices[0].message.content;

    return res.status(200).send(`
      <Response>
        <Message>${reply}</Message>
      </Response>
    `);

  } catch (err) {
    console.log("❌ OPENAI FULL ERROR:", err);

    return res.status(200).send(`
      <Response>
        <Message>Bot sedang sibuk 😅 coba lagi ya</Message>
      </Response>
    `);
  }
}