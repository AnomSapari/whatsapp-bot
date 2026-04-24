import OpenAI from "openai";

export default async function handler(req, res) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    const msg = req.body?.Body || req.body?.message || "";

    console.log("📩 WA:", msg);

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

    res.setHeader("Content-Type", "text/xml");
    return res.status(200).send(`
      <Response>
        <Message>${reply}</Message>
      </Response>
    `);

  } catch (err) {
    console.log(err.message);

    return res.status(200).send(`
      <Response>
        <Message>Bot sedang sibuk 🤖 coba lagi ya</Message>
      </Response>
    `);
  }
}