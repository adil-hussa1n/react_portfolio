const fs = require('fs');
const path = require('path');

const BUILD_DIR = path.resolve(__dirname, '..', 'build');
const INDEX_HTML_PATH = path.join(BUILD_DIR, 'index.html');
const ABOUT_HTML_PATH = path.join(BUILD_DIR, 'about', 'index.html');
const NOT_FOUND_HTML_PATH = path.join(BUILD_DIR, '404.html');

function validateJsonLd(html, fileLabel) {
  const regex = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let count = 0;

  while ((match = regex.exec(html)) !== null) {
    count += 1;
    try {
      JSON.parse(match[1]);
    } catch (err) {
      throw new Error(`Invalid JSON-LD block #${count} in ${fileLabel}: ${err.message}`);
    }
  }

  if (count === 0) {
    throw new Error(`No JSON-LD structured data found in ${fileLabel}`);
  }

  console.log(`[postbuild-seo] Validated ${count} JSON-LD block(s) in ${fileLabel}`);
}

function extractBundleTags(indexHtml) {
  const scriptTags =
    indexHtml.match(/<script\b[^>]*src="\/static\/js\/[^"]+"[^>]*><\/script>/gi) || [];
  const styleTags =
    indexHtml.match(/<link\b[^>]*href="\/static\/css\/[^"]+"[^>]*rel="stylesheet"[^>]*>/gi) ||
    indexHtml.match(/<link\b[^>]*rel="stylesheet"[^>]*href="\/static\/css\/[^"]+"[^>]*>/gi) ||
    [];

  // Also check reversed attribute order in case CRA emits href before rel or vice versa
  const allStyles = new Set([
    ...styleTags,
    ...(indexHtml.match(/<link\b[^>]*href="\/static\/css\/[^"]+"[^>]*>/gi) || []).filter((tag) =>
      /rel="stylesheet"/i.test(tag)
    ),
  ]);

  if (scriptTags.length === 0) {
    throw new Error('Could not find CRA JS bundle <script> tags in build/index.html');
  }
  if (allStyles.size === 0) {
    throw new Error('Could not find CRA CSS bundle <link> tags in build/index.html');
  }

  return [...scriptTags, ...allStyles].join('\n  ');
}

function hydrateAboutPage(bundleTags) {
  if (!fs.existsSync(ABOUT_HTML_PATH)) {
    throw new Error('build/about/index.html is missing');
  }

  let aboutHtml = fs.readFileSync(ABOUT_HTML_PATH, 'utf8');
  const placeholder = '<!-- REACT_BUNDLE_INJECT -->';

  if (aboutHtml.includes(placeholder)) {
    aboutHtml = aboutHtml.replace(placeholder, bundleTags);
  } else {
    aboutHtml = aboutHtml.replace('</head>', `  ${bundleTags}\n</head>`);
  }

  validateJsonLd(aboutHtml, 'build/about/index.html');
  fs.writeFileSync(ABOUT_HTML_PATH, aboutHtml, 'utf8');
  console.log('[postbuild-seo] Injected CRA JS/CSS bundles into build/about/index.html');
}

function generate404Page(indexHtml) {
  let html404 = indexHtml;

  html404 = html404.replace(
    /<title>[\s\S]*?<\/title>/i,
    '<title>404 — Page Not Found | Adil Hussain</title>'
  );
  html404 = html404.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="title" content="404 — Page Not Found | Adil Hussain" />'
  );
  html404 = html404.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="description" content="The page you requested could not be found on Adil Hussain\'s portfolio." />'
  );
  html404 = html404.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  html404 = html404.replace(
    /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="googlebot" content="noindex, nofollow" />'
  );
  html404 = html404.replace(
    /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="bingbot" content="noindex, nofollow" />'
  );
  html404 = html404.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');

  fs.writeFileSync(NOT_FOUND_HTML_PATH, html404, 'utf8');
  console.log('[postbuild-seo] Generated build/404.html (noindex, nofollow)');
}

function main() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    throw new Error('build/index.html is missing — run react-scripts build first');
  }

  const indexHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  validateJsonLd(indexHtml, 'build/index.html');

  const bundleTags = extractBundleTags(indexHtml);
  hydrateAboutPage(bundleTags);
  generate404Page(indexHtml);
}

main();
