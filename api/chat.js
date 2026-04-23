export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Bot aktif 🚀");
  }

  const message = req.body?.message || "kosong";

  const reply = `Bot jawab: ${message}`;

  return res.status(200).json({ reply });
}
