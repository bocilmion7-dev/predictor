export default async function handler(req, res) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).send('GET only');
  const market = req.query.market || 'khm';
  if (!['khm', 'hk'].includes(market)) return res.status(400).send('Invalid market');
  try {
    const response = await fetch('https://investeddata.com/data/' + market, {
      signal: AbortSignal.timeout(15000)
    });
    const html = await response.text();
    res.setHeader('X-Upstream-Status', String(response.status));
    return res.status(response.status).send(html);
  } catch (error) {
    return res.status(502).send('Fetch failed: ' + error.message);
  }
}
