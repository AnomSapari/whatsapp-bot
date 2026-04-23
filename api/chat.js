import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  const msg = req.body?.Body || "";

  console.log("📩 WA MASUK:", msg);

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Kamu adalah customer service WhatsApp profesional.
Jawab dengan:
- sopan
- singkat
- jelas
- emoji sedikit (elegan 💙)

Jika ditanya harga, jelaskan dengan ramah.
Jika ditanya bisnis, bantu seperti konsultan.
          `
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
    console.log(err);

    res.setHeader("Content-Type", "text/xml");
    res.status(200).send(`
      <Response>
        <Message>Maaf, sistem sedang sibuk 😅</Message>
      </Response>
    `);
  }
}