const allowed = new Set(["hongkong-pools", "singapore", "sydney-pools", "magnum-cambodia", "taiwan", "chinapools", "japan", "bullseye", "hklotto", "sdlotto", "north-carolina-day", "california", "connecticut-day", "connecticut-night", "florida-evening", "florida-midday", "georgia-evening", "georgia-midday", "georgia-night", "germany-plus5", "illinois-evening", "illinois-midday", "indiana-evening", "indiana-midday", "kentucky-evening", "kentucky-midday", "maryland-evening", "maryland-midday", "michigan-evening", "michigan-midday", "missouri-evening", "missouri-midday", "morocco-quatro-03-00-wib", "morocco-quatro-18-00-wib", "morocco-quatro-21-00-wib", "morocco-quatro-23-59-wib", "new-jersey-evening", "new-jersey-midday", "new-york-evening", "new-york-midday", "north-carolina-evening", "oregon-04-00-wib", "oregon-07-00-wib", "oregon-10-00-wib", "oregon-13-00-wib", "pcso", "tennesse-evening", "tennesse-midday", "tennesse-morning", "texas-day", "texas-evening", "texas-morning", "texas-night", "toto-macau-5", "toto-macau-1", "toto-macau-2", "toto-macau-3", "toto-macau-4", "toto-macau-6", "virginia-day", "virginia-night", "washington-dc-evening", "washington-dc-midday", "west-virginia", "wisconsin-evening"]);
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') { res.setHeader('Allow','GET'); return res.status(405).json({error:'GET only'}); }
  const market = req.query.market;
  if (typeof market !== 'string' || !allowed.has(market)) return res.status(400).json({error:'Market tidak valid'});
  try {
    const upstream = await fetch('https://angkanet39.com/data-pengeluaran-togel-'+market+'/?col=1&warna=putih', {signal:AbortSignal.timeout(18000),redirect:'manual',headers:{Accept:'text/html'}});
    if (!upstream.ok || req.query.debug === '1') {
      const headers = {};
      for (const key of ['server','content-type','cf-ray','cf-mitigated','retry-after','location','www-authenticate']) {
        const value = upstream.headers.get(key);
        if (value) headers[key] = key === 'location' ? value.split('?')[0].split('#')[0] : value;
      }
      const reader = upstream.body?.getReader();
      let preview = '';
      if (reader) {
        const decoder = new TextDecoder();
        try {
          while (preview.length < 1800) {
            const {done,value} = await reader.read();
            if (done) break;
            preview += decoder.decode(value,{stream:true});
          }
        } finally { await reader.cancel().catch(()=>{}); }
      }
      const diagnostic = {market,status:upstream.status,headers,redirect:upstream.status>=300&&upstream.status<400,bodyPreview:preview.slice(0,1800)};
      console.log('market diagnostic', JSON.stringify({market,status:upstream.status,headers}));
      return res.status(upstream.ok?200:502).json({error:upstream.ok?null:'Angkanet HTTP '+upstream.status,diagnostic});
    }
    if (!(upstream.headers.get('content-type')||'').includes('text/html')) return res.status(502).json({error:'Respons bukan HTML'});
    const html = await upstream.text();
    res.setHeader('Content-Type','text/plain; charset=utf-8');
    return res.status(200).send(html);
  } catch(e) { return res.status(502).json({error:'Koneksi Angkanet gagal: '+e.message}); }
};
