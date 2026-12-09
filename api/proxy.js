export const config = { runtime: 'edge' };

export default async function handler(req) {
  const url = new URL(req.url);
  url.hostname = 'ap' + 'i.tele' + 'gram.org';
  url.port = '';
  url.protocol = 'https:';

  return fetch(url.toString(), {
    method: req.method,
    headers: req.headers,
    body: req.body,
  });
}
