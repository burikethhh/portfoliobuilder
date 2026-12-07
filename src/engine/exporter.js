import JSZip from 'jszip';

function escapePhpSingleQuote(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/[\r\n]+/g, ' ');
}

export function sanitizeDocumentToExportHtml(doc, fallbackRawHtml = '') {
  let html = '';

  if (doc && doc.documentElement) {
    const clone = doc.documentElement.cloneNode(true);

    // Strip Studio-only bridge, overlays, and edit attributes
    clone.querySelector('#portfolio-builder-api')?.remove();
    clone.querySelector('#builder-edit-overlays')?.remove();
    clone.querySelector('#builder-canvas-hover')?.remove();
    clone.querySelector('#device-responsive-style')?.remove();
    clone
      .querySelectorAll('.kpb-photo-edit-btn, .kpb-sec-pill, .kpb-selected-badge, .kpb-float-bar')
      .forEach((el) => el.remove());

    clone.querySelectorAll('.kpb-selected').forEach((el) => {
      el.classList.remove('kpb-selected');
    });

    clone.querySelectorAll('[contenteditable]').forEach((el) => {
      el.removeAttribute('contenteditable');
      el.removeAttribute('spellcheck');
    });

    const cloneBody = clone.querySelector('body');
    cloneBody?.removeAttribute('data-kpb-edit-mode');

    clone.querySelectorAll('.nav-overlay.active, .menu-toggle.active, ul.active, .nav-links.active').forEach((el) => {
      el.classList.remove('active');
    });
    clone.querySelectorAll('[data-kpb-bound]').forEach((el) => {
      el.removeAttribute('data-kpb-bound');
    });
    clone.querySelectorAll('[data-kpb-locked]').forEach((el) => {
      el.removeAttribute('data-kpb-locked');
    });

    html = '<!DOCTYPE html>\n' + clone.outerHTML;
  } else {
    html = fallbackRawHtml;
  }

  if (!html) {
    throw new Error('Preview document is not ready yet.');
  }

  html = html.replace(/<script\s+id=["']portfolio-builder-api["'][^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<style\s+id=["']builder-edit-overlays["'][^>]*>[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<span[^>]*class=["'][^"']*kpb-selected-badge[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, '');
  html = html.replace(/<div[^>]*class=["'][^"']*kpb-float-bar[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '');
  html = html.replace(/\sdata-kpb-locked=["'][^"']*["']/gi, '');
  return html;
}

export function extractCleanExportHtml(previewFrame, fallbackRawHtml = '') {
  try {
    return sanitizeDocumentToExportHtml(previewFrame?.contentDocument, fallbackRawHtml);
  } catch {
    return sanitizeDocumentToExportHtml(null, fallbackRawHtml);
  }
}

export function generateHardenedContactPhp(state) {
  const email = escapePhpSingleQuote(state.contact?.email || 'alex@example.com');
  const fullName = escapePhpSingleQuote(state.brand?.brandMark || 'Portfolio Owner');

  return `<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$recipientEmail = '${email}';
$ownerName = '${fullName}';

$name = trim(str_replace(["\\r", "\\n"], ' ', $_POST['name'] ?? ''));
$email = trim(str_replace(["\\r", "\\n"], '', $_POST['email'] ?? ''));
$subject = trim(str_replace(["\\r", "\\n"], ' ', $_POST['subject'] ?? 'Portfolio Inquiry'));
$message = trim($_POST['message'] ?? '');

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please provide a valid name, email, and message.']);
    exit;
}

$safeSubject = 'Portfolio Contact: ' . mb_substr($subject, 0, 120);
$body = "New message for {$ownerName}\\n\\nFrom: {$name} <{$email}>\\n\\n{$message}\\n";

$headers = implode("\\r\\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Portfolio Contact <noreply@' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . '>',
    'Reply-To: ' . $email
]);

$sent = @mail($recipientEmail, $safeSubject, $body, $headers);
echo json_encode([
    'success' => $sent,
    'message' => $sent ? 'Message sent successfully.' : 'Mail transport unavailable on this host.'
]);
`;
}

export function splitHtmlCssJs(cleanHtml) {
  const styles = [];
  const scripts = [];

  let stripped = String(cleanHtml || '').replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi, (_m, _attrs, css) => {
    if (css && css.trim()) styles.push(css.trim());
    return '';
  });

  stripped = stripped.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrs, js) => {
    if (/\bsrc\s*=/i.test(attrs) || /type\s*=\s*["']application\/ld\+json/i.test(attrs)) {
      return full;
    }
    if (js && js.trim()) scripts.push(js.trim());
    return '';
  });

  if (/<\/head>/i.test(stripped)) {
    stripped = stripped.replace(/<\/head>/i, '  <link rel="stylesheet" href="styles.css">\n</head>');
  }
  if (/<\/body>/i.test(stripped)) {
    stripped = stripped.replace(/<\/body>/i, '  <script src="script.js"></script>\n</body>');
  }

  return {
    indexHtml: stripped,
    css: styles.join('\n\n'),
    js: scripts.join('\n\n')
  };
}

export function generateExportReadme(state, templateName, stackFormat = 'standalone') {
  const name = state.brand?.brandMark || 'Portfolio Owner';
  const modeLabel =
    stackFormat === 'php-kit'
      ? 'Modular PHP Full-Stack Starter (index.php + includes/ + styles.css + script.js)'
      : stackFormat === 'html-css-js'
        ? 'Modular HTML5 + CSS3 + JavaScript (index.html + styles.css + script.js)'
        : 'All-in-One Standalone HTML5 (index.html)';
  return `KETH'S PORTFOLIO STUDIO — EXPORT PACKAGE
========================================

Owner: ${name}
Template: ${templateName || state.templateId}
Stack Format: ${modeLabel}
Exported: ${new Date().toISOString()}

FILES INCLUDED
--------------
${
  stackFormat === 'php-kit'
    ? '1. index.php + includes/   - Modular PHP template with separate head & footer partials\n2. styles.css              - Complete portfolio & builder CSS\n3. script.js               - Interactive navigation, lightbox & 3D tilt JS'
    : stackFormat === 'html-css-js'
      ? '1. index.html              - Clean semantic HTML5 entry point\n2. styles.css              - Complete portfolio & builder CSS\n3. script.js               - Interactive navigation, lightbox & 3D tilt JS'
      : '1. index.html              - Complete standalone portfolio website (images embedded cleanly)'
}
4. contact.php             - Hardened PHP form handler (optional)
5. portfolio-project.json  - Re-importable studio backup file
6. README.txt              - Deployment instructions

QUICK DEPLOYMENT
----------------
- Static hosts (Vercel, Netlify, GitHub Pages, Cloudflare Pages):
  Upload index.html (and styles.css / script.js if using modular HTML+CSS+JS).
- PHP / Apache / cPanel hosting:
  Upload all extracted files to public_html/ (Apache automatically serves index.php / index.html).
- Re-edit later:
  Open Keth's Portfolio Studio and click Import -> select portfolio-project.json.
`;
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function makeSlug(state) {
  return (
    (state.brand?.brandMark || state.projectTitle || 'portfolio')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'portfolio'
  );
}

export function downloadStandaloneHtml(state, htmlContent) {
  triggerBlobDownload(
    new Blob([htmlContent], { type: 'text/html;charset=utf-8' }),
    `${makeSlug(state)}-portfolio.html`
  );
}

export function downloadProjectJson(state) {
  triggerBlobDownload(
    new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' }),
    `${makeSlug(state)}-project.json`
  );
}

export async function downloadZipPackage(state, htmlContent, templateName, stackFormat = 'standalone') {
  const zip = new JSZip();

  if (stackFormat === 'html-css-js' || stackFormat === 'php-kit') {
    const split = splitHtmlCssJs(htmlContent);
    zip.file('styles.css', split.css);
    zip.file('script.js', split.js);

    if (stackFormat === 'php-kit') {
      const bodyMatch = split.indexHtml.match(/([\s\S]*?<body[^>]*>)([\s\S]*?)(<\/body>[\s\S]*)/i);
      if (bodyMatch) {
        zip.file(
          'includes/head.php',
          `<?php\n$siteTitle = ${JSON.stringify(state.brand?.brandMark || 'Portfolio')};\n?>\n${bodyMatch[1]}`
        );
        zip.file('includes/footer.php', bodyMatch[3]);
        zip.file(
          'index.php',
          `<?php include __DIR__ . '/includes/head.php'; ?>\n${bodyMatch[2]}\n<?php include __DIR__ . '/includes/footer.php'; ?>\n`
        );
      } else {
        zip.file('index.php', split.indexHtml);
      }
    } else {
      zip.file('index.html', split.indexHtml);
    }
  } else {
    zip.file('index.html', htmlContent);
  }

  zip.file('contact.php', generateHardenedContactPhp(state));
  zip.file('README.txt', generateExportReadme(state, templateName, stackFormat));
  zip.file('portfolio-project.json', JSON.stringify(state, null, 2));

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, `${makeSlug(state)}-portfolio-kit.zip`);
}
