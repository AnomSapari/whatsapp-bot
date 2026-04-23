export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Bot aktif 🚀");
  }

  const message = req.body?.message || "kosong";

  return res.status(200).json({
    reply: "Bot jawab: " + message
  });
}