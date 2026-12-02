const URL = 'https://jdcubqtsbktoklijvewb.supabase.co/functions/v1/empathy-game';

const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkY3VicXRzYmt0b2tsaWp2ZXdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMzgyMTAsImV4cCI6MjExMTgxNDIxMH0.hx6FImioOBvkjQn7P0aqGEePQxh6E8-kfk8zQD9eSiE';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST')
    return res.status(405).json({
      error: 'Metodă neacceptată.'
    });

  try {
    const body = typeof req.body === 'string'
      ? req.body
      : JSON.stringify(req.body || {});

    const response = await fetch(URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: KEY,
        Authorization: 'Bearer ' + KEY
      },
      body
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (e) {
    return res.status(503).json({
      error: 'Conexiunea la baza de date nu răspunde.'
    });
  }
};
