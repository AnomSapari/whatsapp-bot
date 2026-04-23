export default function handler(req, res) {
  res.setHeader("Content-Type", "text/xml");

  res.status(200).send(`
    <Response>
      <Message>TEST VERCEL BERHASIL</Message>
    </Response>
  `);
}