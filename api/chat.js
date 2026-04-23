export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Bot aktif 🚀");
  }

  let message = "";

  try {
    // kalau dari curl / JSON
    message = req.body?.message || "";
  } catch (e) {}

  const reply = `Bot jawab: ${message}`;

  return res.status(200).json({ reply });
}