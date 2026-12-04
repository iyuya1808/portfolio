// Build the page's JSON-LD (ProfilePage + Person + Organization + the list of works).
// `node scripts/jsonld.mjs` rewrites the block in index.html. build-en.mjs uses buildJsonLd for the English
// page and fails the deploy when index.html's block no longer matches the page (for example after adding a work).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const base = 'https://technophere.com/portfolio/';
const person = `${base}#person`;
const organization = 'https://technophere.com/#organization';

const text = {
  ja: {
    url: base,
    name: '糸長優矢',
    alternateName: 'Yuya Itonaga',
    familyName: '糸長',
    givenName: '優矢',
    jobTitle: '代表',
    description: '株式会社Technophere代表。慶應義塾大学 理工学部 システムデザイン工学科の学生。慶應生向けアプリKPassを開発し、ゲーム攻略LabなどのWebサイトを運営している。',
    organization: '株式会社Technophere',
    university: '慶應義塾大学',
    knowsAbout: ['iOS アプリ開発', 'SwiftUI', 'Kotlin Multiplatform', 'Flutter', 'WordPress', 'SEO', 'AI 駆動開発'],
  },
  en: {
    url: `${base}en/`,
    name: 'Yuya Itonaga',
    alternateName: '糸長優矢',
    familyName: 'Itonaga',
    givenName: 'Yuya',
    jobTitle: 'Founder',
    description: 'Founder of Technophere Inc. and a student in the Department of System Design Engineering, Faculty of Science and Technology, Keio University. He develops KPass, an app for Keio students, and runs websites including the Game Lab series.',
    organization: 'Technophere Inc.',
    university: 'Keio University',
    knowsAbout: ['iOS app development', 'SwiftUI', 'Kotlin Multiplatform', 'Flutter', 'WordPress', 'SEO', 'AI-assisted development'],
  },
};

// The stylesheet version (?v=YYYYMMDD…) changes with every content update, so it doubles as the modified date.
function modifiedDate(doc) {
  const version = doc.querySelector('link[rel="stylesheet"][href*="style.css"]')?.getAttribute('href').match(/v=(\d{4})(\d{2})(\d{2})/);
  if (!version) throw new Error('style.css needs ?v=YYYYMMDD for dateModified');
  return `${version[1]}-${version[2]}-${version[3]}`;
}

export function buildJsonLd(doc, lang) {
  const t = text[lang];
  const works = [...doc.querySelectorAll('#products .index > li')].map((li, i) => {
    const link = li.querySelector('a[href]');
    const name = li.querySelector('.entry__name')?.textContent.trim();
    const description = li.querySelector('.entry__desc')?.textContent.trim();
    if (!link || !name || !description) throw new Error(`Index row ${i + 1} needs a link, .entry__name and .entry__desc`);
    return {
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': li.dataset.kind === 'site' ? 'WebSite' : 'CreativeWork',
        name,
        url: link.getAttribute('href'),
        description,
        creator: { '@id': person },
      },
    };
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${t.url}#page`,
        url: t.url,
        name: doc.title,
        inLanguage: lang,
        dateModified: modifiedDate(doc),
        isPartOf: { '@id': 'https://technophere.com/#website' },
        mainEntity: { '@id': person },
        primaryImageOfPage: `${base}assets/images/photo/lab-1600.webp`,
        hasPart: { '@id': `${t.url}#works` },
      },
      {
        '@type': 'Person',
        '@id': person,
        name: t.name,
        alternateName: t.alternateName,
        familyName: t.familyName,
        givenName: t.givenName,
        url: t.url,
        image: `${base}assets/images/photo/lab-1600.webp`,
        description: t.description,
        jobTitle: t.jobTitle,
        worksFor: { '@id': organization },
        affiliation: { '@type': 'CollegeOrUniversity', name: t.university, url: 'https://www.keio.ac.jp/' },
        sameAs: ['https://github.com/iyuya1808'],
        knowsAbout: t.knowsAbout,
      },
      {
        '@type': 'Organization',
        '@id': organization,
        name: t.organization,
        url: 'https://technophere.com/',
        founder: { '@id': person },
        sameAs: ['https://x.com/technophere'],
      },
      {
        '@type': 'ItemList',
        '@id': `${t.url}#works`,
        name: doc.querySelector('#index-title').textContent.trim(),
        numberOfItems: works.length,
        itemListElement: works,
      },
    ],
  };
}

export const jsonLdText = (data) => `\n  ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')}\n  `;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { JSDOM } = await import('jsdom');
  const file = new URL('../index.html', import.meta.url);
  const html = readFileSync(file, 'utf8');
  const doc = new JSDOM(html).window.document;
  const block = /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/;
  if (!block.test(html)) throw new Error('index.html has no JSON-LD block');
  writeFileSync(file, html.replace(block, (_, open, close) => `${open}${jsonLdText(buildJsonLd(doc, 'ja'))}${close}`));
  console.log('index.html の JSON-LD を更新しました');
}
