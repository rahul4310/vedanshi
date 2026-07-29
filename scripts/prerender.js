import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const INDEX_HTML_PATH = path.resolve(DIST_DIR, 'index.html');
const PROJECTS_JSON_PATH = path.resolve(ROOT_DIR, 'src', 'generated', 'projects.json');
const BASE_URL = 'https://rahul4310.github.io/vedanshi/';

function escapeHtml(str) {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function prerender() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    console.error('dist/index.html not found! Build Vite app first.');
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf-8');
  let projects = [];

  try {
    if (fs.existsSync(PROJECTS_JSON_PATH)) {
      projects = JSON.parse(fs.readFileSync(PROJECTS_JSON_PATH, 'utf-8'));
    }
  } catch (e) {
    console.error('Failed to read projects.json:', e);
  }

  console.log(`Pre-rendering SSG for Homepage + ${projects.length} projects...`);

  // 1. Pre-render Homepage (dist/index.html)
  const homeCardsHtml = projects.map(p => `
    <div class="project-card">
      <div class="card-header">
        <span class="python-icon">🐍</span>
        ${p.isDemo ? '<span class="demo-badge">DEMO</span>' : ''}
      </div>
      <h3 class="project-title">${escapeHtml(p.title)}</h3>
      <p class="project-description">${escapeHtml(p.description || 'Interactive Python project by Vedanshi.')}</p>
      <div class="concepts-list">
        ${p.concepts.map(c => `<span class="concept-tag">${escapeHtml(c)}</span>`).join('')}
      </div>
    </div>
  `).join('');

  const homeRootHtml = `
    <div class="app-container">
      <nav class="navbar">
        <div class="navbar-container">
          <a href="/vedanshi/" class="navbar-brand">
            <span class="brand-icon">🐍</span>
            <span class="brand-text">Vedanshi</span>
          </a>
        </div>
      </nav>
      <div class="home-container">
        <section class="hero-section">
          <h1>Hi, I'm Vedanshi <span class="wave">👋</span></h1>
          <p class="bio">An 8th-grade student at <strong>Little Angels High School (LAHS), Gwalior</strong>, passionate about Python programming. Browse, edit, and run my <strong>${projects.length} interactive Python projects</strong> right in your browser!</p>
        </section>
        <section class="projects-section">
          <h2>Python Projects (${projects.length})</h2>
          <div class="projects-grid">
            ${homeCardsHtml}
          </div>
        </section>
      </div>
    </div>
  `;

  // Update dist/index.html with SEO fallback in <noscript> and styled loader in #root
  const homeLoaderHtml = `
    <div id="root">
      <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; font-family: 'Outfit', 'Inter', system-ui, sans-serif; color: #4A5568; background: #F7FAFC; text-align: center; padding: 1rem;">
        <h2 style="font-size: 1.5rem; font-weight: 700; color: #2D3748; margin-bottom: 0.5rem;">Vedanshi's Python Portfolio</h2>
        <p style="font-size: 0.95rem; color: #718096; margin: 0;">Loading interactive environment...</p>
      </div>
    </div>
    <noscript>
      ${homeRootHtml}
    </noscript>
  `;
  let homeHtml = templateHtml.replace(/<div id="root">[\s\S]*?<\/div>/, homeLoaderHtml);
  fs.writeFileSync(INDEX_HTML_PATH, homeHtml, 'utf-8');
  console.log('✔ Generated dist/index.html (Homepage SSG)');

  // 2. Pre-render Individual Project Pages (dist/project/<id>/index.html)
  projects.forEach(project => {
    const projectDir = path.resolve(DIST_DIR, 'project', project.id);
    fs.mkdirSync(projectDir, { recursive: true });

    const projectCanonicalUrl = `${BASE_URL}project/${project.id}/`;
    const projectTitle = `${project.title} — Vedanshi's Python Portfolio`;
    const projectDesc = `${project.description || `Interactive ${project.title} in Python.`} Built by Vedanshi Jain (LAHS Gwalior). Edit and run directly in your browser.`;

    const projectRootHtml = `
      <div class="app-container">
        <nav class="navbar">
          <div class="navbar-container">
            <a href="/vedanshi/" class="navbar-brand">
              <span class="brand-icon">🐍</span>
              <span class="brand-text">Vedanshi</span>
            </a>
          </div>
        </nav>
        <div class="project-details-container">
          <header class="project-header">
            <a href="/vedanshi/" class="btn-back">← Back to Gallery</a>
            <div class="title-section">
              <h1>${escapeHtml(project.title)}</h1>
              <p class="subtitle">${escapeHtml(project.description)}</p>
            </div>
          </header>
          <div class="project-workspace">
            <section class="editor-section">
              <div class="section-header">
                <h3>📝 Source Code</h3>
              </div>
              <pre style="padding: 1rem; background: #1e1e1e; color: #d4d4d4; overflow-x: auto; border-radius: 0 0 16px 16px;"><code>${escapeHtml(project.source)}</code></pre>
            </section>
            <section class="execution-section">
              <div class="section-header">
                <h3>🚀 Output</h3>
              </div>
              <div class="terminal-wrapper" style="padding: 1rem; background: #1e1e1e; color: #4af626;">
                <p>Click Run to execute Python code in your browser.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    `;

    const projectLoaderHtml = `
      <div id="root">
        <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; font-family: 'Outfit', 'Inter', system-ui, sans-serif; color: #4A5568; background: #F7FAFC; text-align: center; padding: 1rem;">
          <h2 style="font-size: 1.5rem; font-weight: 700; color: #2D3748; margin-bottom: 0.5rem;">${escapeHtml(project.title)}</h2>
          <p style="font-size: 0.95rem; color: #718096; margin: 0;">Loading interactive Python environment...</p>
        </div>
      </div>
      <noscript>
        ${projectRootHtml}
      </noscript>
    `;

    let pageHtml = templateHtml;

    // Replace Head Meta
    pageHtml = pageHtml.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(projectTitle)}</title>`);
    pageHtml = pageHtml.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escapeHtml(projectDesc)}" />`);
    pageHtml = pageHtml.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${projectCanonicalUrl}" />`);
    pageHtml = pageHtml.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${escapeHtml(projectTitle)}" />`);
    pageHtml = pageHtml.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${escapeHtml(projectDesc)}" />`);
    pageHtml = pageHtml.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${projectCanonicalUrl}" />`);

    // Inject Root Loader + Noscript SEO
    pageHtml = pageHtml.replace(/<div id="root">[\s\S]*?<\/div>/, projectLoaderHtml);

    fs.writeFileSync(path.resolve(projectDir, 'index.html'), pageHtml, 'utf-8');
  });

  console.log(`✔ Generated ${projects.length} static project HTML pages!`);
}

prerender();
