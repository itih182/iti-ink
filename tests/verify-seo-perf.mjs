import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const schemaMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);

assert.ok(schemaMatch, 'JSON-LD schema must exist');
assert.match(html, /<link rel="canonical" href="https:\/\/itinktattoo\.com\.br\/" \/>/);
assert.doesNotMatch(html, /itih182\.github\.io|https:\/\/iti\.ink\//);
assert.match(html, /id="faq"/);
assert.equal((html.match(/<details class="faq-item"/g) ?? []).length, 4);

const schema = JSON.parse(schemaMatch[1]);
const business = schema['@graph'].find((node) => node.name === 'Iti.ink tattoo studio');
assert.ok(business, 'TattooParlor schema must exist');
assert.equal(business.url, 'https://itinktattoo.com.br/');
assert.equal(business['@id'], 'https://itinktattoo.com.br/#tattooparlor');
assert.equal(business.telephone, '+55-48-98859-5450');
assert.equal(business.address.streetAddress, 'Rua Campos Novos, 235');
assert.equal(business.address.addressLocality, 'Criciúma');
assert.equal(business.address.postalCode, '88803-320');
assert.deepEqual(
  { latitude: business.geo.latitude, longitude: business.geo.longitude },
  { latitude: -28.697776, longitude: -49.381006 },
  'geo must match the Google Business Profile pin',
);
assert.deepEqual(business.openingHoursSpecification, [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '22:00',
    description: 'Atendimento com hora marcada',
  },
]);
assert.ok(
  !JSON.stringify(business.openingHoursSpecification).includes('Sunday'),
  'Sunday must stay closed (Mon-Sat 10:00-22:00)',
);
const faq = schema['@graph'].find((node) => node['@type'] === 'FAQPage');
assert.deepEqual(
  faq.mainEntity.map((question) => question.name),
  [
    'Como funciona o orçamento e o agendamento?',
    'Qual é a especialidade do estúdio?',
    'O atendimento é por ordem de chegada ou hora marcada?',
    'Vocês fazem cobertura ou reforma de tatuagens antigas?',
  ],
);
assert.deepEqual(
  business.areaServed.map((area) => area.name),
  ['Criciúma', 'São Luís', 'Santa Bárbara', 'Próspera', 'Içara'],
  'areaServed must target requested hyperlocal areas',
);
assert.match(business.description, /Prefeitura Municipal de Criciúma/);
assert.match(business.description, /Parque das Nações/);

assert.match(html, /Localizado no bairro São Luís, próximo à Prefeitura Municipal de Criciúma\./);
assert.match(html, /Itiberê Riffel é tatuador em Criciúma com mais de/);
assert.match(html, /Segunda a Sábado • <span class="num">10<\/span>h às <span class="num">22<\/span>h/);
assert.doesNotMatch(html, /Domingo a Sábado|09h às 19h/);

const gallery = html.match(/<div class="gallery-grid" id="gallery-grid">([\s\S]*?)<\/div>\s*<div class="gallery-cta-wrap">/);
assert.ok(gallery, 'gallery must exist');
assert.equal((gallery[1].match(/<button type="button" class="tattoo-card"/g) ?? []).length, 10);
assert.equal((gallery[1].match(/<div class="tattoo-card"/g) ?? []).length, 0);
assert.equal((gallery[1].match(/aria-label=/g) ?? []).length, 0);
assert.match(gallery[1], /(?:tatuador em Criciúma|Estúdio iti\.ink)/i);
assert.doesNotMatch(
  html,
  /document\.querySelectorAll\('\.tattoo-card'\)\.forEach\(\(card, idx\) => \{[\s\S]*?card\.addEventListener\('keydown'/,
  'native buttons must not retain duplicate keyboard handlers',
);

assert.match(html, /<source srcset="logo\.webp" type="image\/webp" \/>/);
assert.match(html, /\.tattoo-card\s*\{[\s\S]*?appearance:\s*none;/);
assert.doesNotMatch(
  html,
  /addColorStop\(0\.5,\s*s\.glowColor\.replace/,
  'canvas gradient must convert hex colors to rgba, not strip the hash',
);

console.log('SEO and gallery accessibility checks passed.');
