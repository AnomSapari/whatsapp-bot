import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  try {
    // Twilio biasanya kirim form-data, bukan JSON
    let msg = "";

    if (req.body) {
      msg = req.body.Body || req.body.message || "";
    }

    console.log("📩 WA MASUK:", msg);

    if (!msg) {
      throw new Error("Message kosong");
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Kamu CS WhatsApp profesional, jawab singkat & sopan 💙"
        },
        {
          role: "user",
          content: msg
        }
      ]
    });

    const reply = completion.choices[0].message.content;

    res.setHeader("Content-Type", "text/xml");
    res.status(200).send(`
      <Response>
        <Message>${reply}</Message>
      </Response>
    `);

  } catch (err) {
    console.log("❌ ERROR:", err.message);

    res.setHeader("Content-Type", "text/xml");
    res.status(200).send(`
      <Response>
        <Message>Maaf, sistem sedang gangguan koneksi 😅</Message>
      </Response>
    `);
  }
}