export default function handler(req, res) {
  const usd = Number(req.query.usd); // السعر بالدولار
  const rate = 230; // 1 دولار = 230 دج
  const result = usd * rate;

  res.status(200).json({ result });
}
