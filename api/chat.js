import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

console.log("ENV STATUS:", apiKey ? "ADA" : "KOSONG");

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

  } catch (err) {
    console.log("ERROR:", err.message);

    return res.status(200).send(`
      <Response>
        <Message>Bot sedang sibuk 😅 coba lagi ya</Message>
      </Response>
    `);
  }
}