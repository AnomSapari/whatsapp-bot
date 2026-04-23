export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method tidak diizinkan" });
  }

  try {
    const { message } = req.body;

    console.log("Pesan masuk:", message);

    // sementara test dulu tanpa OpenAI
    let reply = "Bot jawab: " + message;

    res.status(200).json({ reply });

  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ error: "Terjadi error" });
  }
}