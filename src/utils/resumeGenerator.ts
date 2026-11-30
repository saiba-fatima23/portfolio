import type { PortfolioData } from '../types/portfolio';

export function downloadPortfolioResume(data: PortfolioData) {
  // 1. If the owner uploaded a custom PDF/file resume in Customization Dashboard, download it directly
  if (data.profile.resumeDataUrl) {
    const link = document.createElement('a');
    link.href = data.profile.resumeDataUrl;
    link.download = data.profile.resumeFileName || `${data.profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  // 2. Otherwise generate a clean, print-ready standalone HTML Resume document and download immediately
  const esc = (str: string) =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const skillsByCat = new Map<string, string[]>();
  for (const s of data.skills) {
    const list = skillsByCat.get(s.category) || [];
    list.push(s.name);
    skillsByCat.set(s.category, list);
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(data.profile.name)} — Curriculum Vitae</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Inter, system-ui, sans-serif; color: #0f172a; background: #f8fafc; line-height: 1.55; padding: 36px; }
    .sheet { max-width: 860px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 44px; box-shadow: 0 10px 30px rgba(15,23,42,0.06); }
    header { border-bottom: 2px solid #6d28d9; padding-bottom: 20px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; }
    h1 { font-size: 28px; color: #090B20; letter-spacing: -0.02em; }
    .role { color: #6d28d9; font-weight: 600; font-size: 15px; margin-top: 4px; }
    .meta { font-size: 13px; color: #475569; text-align: right; }
    .meta a { color: #2563eb; text-decoration: none; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; color: #6d28d9; margin: 22px 0 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    p.summary { font-size: 14px; color: #334155; }
    .skill-row { font-size: 13px; margin-bottom: 5px; }
    .skill-cat { font-weight: 600; color: #0f172a; }
    .item { margin-bottom: 14px; }
    .item-head { display: flex; justify-content: space-between; font-weight: 600; font-size: 14px; color: #0f172a; }
    .item-sub { font-size: 13px; color: #475569; margin-bottom: 4px; }
    .item-desc { font-size: 13px; color: #334155; }
    .print-note { text-align: center; margin-bottom: 16px; font-size: 12px; color: #64748b; }
    @media print { body { background: #fff; padding: 0; } .sheet { box-shadow: none; border: none; padding: 16px; } .print-note { display: none; } }
  </style>
</head>
<body>
  <div class="print-note">Tip: Press Ctrl+P / Cmd+P to save directly as PDF.</div>
  <div class="sheet">
    <header>
      <div>
        <h1>${esc(data.profile.name)}</h1>
        <div class="role">${esc(data.profile.role)}</div>
        <div style="font-size:13px;color:#64748b;margin-top:4px;">${esc(data.profile.location)}</div>
      </div>
      <div class="meta">
        <div>${esc(data.socials.email)}</div>
        <div><a href="${esc(data.socials.github)}">${esc(data.socials.github)}</a></div>
        <div><a href="${esc(data.socials.linkedin)}">${esc(data.socials.linkedin)}</a></div>
      </div>
    </header>

    <h2>Executive Summary</h2>
    <p class="summary">${esc(data.profile.shortIntro)} ${esc(data.profile.aboutLead)}</p>

    <h2>Technical Domains &amp; Stack</h2>
    ${Array.from(skillsByCat.entries())
      .map(
        ([cat, names]) =>
          `<div class="skill-row"><span class="skill-cat">${esc(cat)}:</span> ${esc(names.join(' • '))}</div>`
      )
      .join('')}

    <h2>Selected Engineering Missions &amp; Projects</h2>
    ${data.projects
      .slice(0, 5)
      .map(
        (p) => `
      <div class="item">
        <div class="item-head"><span>${esc(p.title)} (${esc(p.category)})</span><span>${esc(p.year)}</span></div>
        <div class="item-sub">Stack: ${esc(p.technologies.join(', '))}</div>
        <div class="item-desc">${esc(p.description)}</div>
      </div>`
      )
      .join('')}

    <h2>Education</h2>
    ${data.education
      .map(
        (e) => `
      <div class="item">
        <div class="item-head"><span>${esc(e.degreeOrTitle)} — ${esc(e.institution)}</span><span>${esc(e.period)}</span></div>
        <div class="item-desc">${esc(e.description)}</div>
      </div>`
      )
      .join('')}

    <h2>Achievements, Internships &amp; Awards</h2>
    ${data.achievements
      .map(
        (a) => `
      <div class="item">
        <div class="item-head"><span>${esc(a.title)} — ${esc(a.organization)}</span><span>${esc(a.date)}</span></div>
        <div class="item-desc">${esc(a.description)}</div>
      </div>`
      )
      .join('')}
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.profile.name.replace(/\s+/g, '_')}_Resume.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}
