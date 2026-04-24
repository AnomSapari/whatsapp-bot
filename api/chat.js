import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  let msg = "";

  try {
    msg = req.body?.Body || req.body?.message || "";

    console.log("📩 WA MASUK:", msg);

    let reply = "";

    // 🔥 FALLBACK kalau OpenAI error
    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah customer service WhatsApp profesional. Jawab singkat, sopan, pakai emoji sedikit 💙"
          },
          {
            role: "user",
            content: msg
          }
        ]
      });

      reply = completion.choices[0].message.content;

    } catch (aiError) {
      console.log("❌ AI ERROR:", aiError.message);

      // fallback jawaban kalau OpenAI gagal
      reply = "Maaf, saya sedang gangguan koneksi 🤖💙 Coba lagi sebentar ya.";
    }

    res.setHeader("Content-Type", "text/xml");
    res.status(200).send(`
      <Response>
        <Message>${reply}</Message>
      </Response>
    `);

  } catch (err) {
    console.log("❌ SYSTEM ERROR:", err.message);

    res.setHeader("Content-Type", "text/xml");
    res.status(200).send(`
      <Response>
        <Message>Bot sedang sibuk 😅 coba lagi ya</Message>
      </Response>
    `);
  }
}