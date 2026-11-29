// Haunted Ops — Spirit Registry
// Edit this single array to change what the dashboard watches.
// mode: 'json-status' | 'http' | 'nocors'
//   json-status: fetch JSON, read statusPath, compare against okValues / degradedValues
//   http:        response.ok decides; latency decides Resting vs Stirring
//   nocors:      opaque reachability probe for endpoints without CORS headers
window.SPIRITS = [
  {
    id: 'github-status',
    name: 'GitHub Status',
    epitaph: 'Keeper of a million repos',
    url: 'https://www.githubstatus.com/api/v2/status.json',
    mode: 'json-status',
    statusPath: 'status.indicator',
    okValues: ['none'],
    degradedValues: ['minor'],
    grave: '🐙'
  },
  {
    id: 'hacker-news',
    name: 'Hacker News API',
    epitaph: 'Whispers from the orange crypt',
    url: 'https://hacker-news.firebaseio.com/v0/maxitem.json',
    mode: 'http',
    grave: '🔥'
  },
  {
    id: 'npm-registry',
    name: 'npm Registry',
    epitaph: 'Eleven million packages deep',
    url: 'https://registry.npmjs.org/-/ping',
    mode: 'http',
    grave: '📦'
  },
  {
    id: 'open-meteo',
    name: 'Open-Meteo',
    epitaph: 'Reads the weather in the bones',
    url: 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m',
    mode: 'http',
    grave: '🌦️'
  },
  {
    id: 'httpbin-200',
    name: 'httpbin (200)',
    epitaph: 'The reliable corpse',
    url: 'https://httpbin.org/status/200',
    mode: 'http',
    grave: '🗄️'
  },
  {
    id: 'cloudflare-trace',
    name: 'Cloudflare Edge',
    epitaph: 'Guardian at the fog gate',
    url: 'https://www.cloudflare.com/cdn-cgi/trace',
    mode: 'nocors',
    grave: '☁️'
  },
  {
    id: 'cursed-500',
    name: 'The Cursed Endpoint',
    epitaph: 'It returns 500. It always returns 500.',
    url: 'https://httpbin.org/status/500',
    mode: 'http',
    grave: '💀'
  }
];
