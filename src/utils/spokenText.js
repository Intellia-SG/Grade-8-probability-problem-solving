const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

export function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + words(n % 100) : '');
  return String(n);
}

const IRREG = {
  one: 'first',
  two: 'second',
  three: 'third',
  five: 'fifth',
  eight: 'eighth',
  nine: 'ninth',
  twelve: 'twelfth',
};

function ordinal(n) {
  const w = words(n);
  const parts = w.split(/([ -])/);
  let last = parts.pop();
  last = IRREG[last] || (last.endsWith('y') ? last.slice(0, -1) + 'ieth' : last + 'th');
  return parts.join('') + last;
}

export function spokenFraction(n, d) {
  if (d === 1) return words(n);
  if (d === 2) return n === 1 ? 'one half' : `${words(n)} halves`;
  if (d === 4) return n === 1 ? 'one quarter' : `${words(n)} quarters`;
  const den = ordinal(d);
  return `${words(n)} ${n === 1 ? den : den + 's'}`;
}

export function toSpokenText(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/P\(not ([^)]+)\)/g, 'the probability of not $1')
    .replace(/P\(([^)]+)\)/g, 'the probability of $1')
    .replace(/(\d+)\/(\d+)/g, (_, n, d) => spokenFraction(+n, +d))
    .replace(/(\d+(?:\.\d+)?)%/g, '$1 percent')
    .replace(/×/g, ' times ')
    .replace(/−/g, ' minus ')
    .replace(/÷/g, ' divided by ')
    .replace(/=/g, ' equals ')
    .replace(/′/g, ' complement')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

