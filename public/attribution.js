const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const current = new URL(location.href);
const attribution = new URLSearchParams();
for (const key of keys) {
  const value = current.searchParams.get(key);
  if (value && /^[\p{L}\p{N}_. -]{1,80}$/u.test(value)) attribution.set(key, value);
}
if (!attribution.has('utm_source') && document.referrer && new URL(document.referrer).hostname === 'chatgpt.com') {
  attribution.set('utm_source', 'chatgpt.com');
}
if (attribution.size) {
  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const target = new URL(link.href);
    if (target.origin !== current.origin) continue;
    for (const [key, value] of attribution) target.searchParams.set(key, value);
    link.href = target.pathname + target.search + target.hash;
  }
}
