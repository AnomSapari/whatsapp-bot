import OpenAI from "openai";

console.log("ENV CHECK:", process.env.OPENAI_API_KEY);
const apiKey = process.env.OPENAI_API_KEY;

const client = new OpenAI({
  apiKey: apiKey,
});

function getMessage(req) {
  try {
    const body = req.body;

    if (!body) return "";

    if (typeof body === "string") {
      const parsed = JSON.parse(body);
      return parsed?.message || parsed?.Body || "";
    }

    return body?.message || body?.Body || "";
  } catch (err) {
    console.log("PARSE ERROR:", err.message);
    return "";
  }
}

export default async function handler(req, res) {
  try {
    const msg = getMessage(req);

    console.log("📩 WA:", msg);

    if (!apiKey) {
      return res.status(200).send(`
        <Response>
          <Message>Server belum siap (API KEY kosong) ⚠️</Message>
        </Response>
      `);
    }

    if (!msg) {
      return res.status(200).send(`
        <Response>
          <Message>Pesan tidak terbaca kak 😅</Message>
        </Response>
      `);
    }

    const result = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Kamu CS WhatsApp profesional, ramah, singkat, dan pakai emoji elegan 💙",
        },
        { role: "user", content: msg },
      ],
    });

    const reply = result.choices?.[0]?.message?.content || "Maaf kak 😅";

    return res.status(200).send(`
      <Response>
        <Message>${reply}</Message>
      </Response>
    `);

  } 

  catch (err) {
  console.log("FULL ERROR:", err);

  return res.status(200).send(`
    <Response>
      <Message>ERROR: ${err.message}</Message>
    </Response>
  `);
}

}