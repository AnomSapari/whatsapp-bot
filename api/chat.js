export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).send("Bot aktif 🚀");
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const msg =
    req.body?.Body ||
    req.body?.message ||
    req.body?.text ||
    "";

  let reply = "Maaf kak, saya tidak mengerti 😅";

  const text = msg.toLowerCase();

  if (text.includes("halo")) {
    reply = "Halo juga 👋 terima kasih sudah chat!";
  } 
  else if (text.includes("harga")) {
    reply = "Harga mulai Rp50.000 💰 Mau lihat katalog?";
  } 
  else if (text.includes("beli")) {
    reply = "Silakan kirim alamat ya 📦";
  }

  return res.status(200).json({
    reply: reply
  });
}