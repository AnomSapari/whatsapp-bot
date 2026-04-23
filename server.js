import http from "http";
import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;


const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/chat") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const params = new URLSearchParams(body);
      const msg = params.get("Body");

      console.log("📩 WA MASUK:", msg);

      if (text.includes("halo")) {
         reply = "Terima kasih sudah menghubungi kami 🙏\n\n" + reply;
      } else if (text.includes("harga")) {
         reply = "Harga mulai Rp50.000 kak 💰 Mau lihat katalog?";
      } else if (text.includes("beli")) {
        reply = "Silakan kirim alamat ya kak 📦";
      } else {
        reply = "Maaf kak, bisa dijelaskan lagi?";
      }

      res.writeHead(200, { "Content-Type": "text/xml" });
      res.end(`
        <Response>
          <Message>${reply}</Message>
        </Response>
      `);
    });

  } else {
    res.writeHead(200);
    res.end("SERVER HIDUP");
  }
});

server.listen(3000, () => {
  console.log("🚀 Server jalan di 3000");
});