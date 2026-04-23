export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  const msg = req.body.Body;

  console.log("📩 WA MASUK:", msg);

  let reply = "Bot jawab: " + msg;

  res.setHeader("Content-Type", "text/xml");

  res.status(200).send(`
    <Response>
      <Message>${reply}</Message>
    </Response>
  `);
}