(function () {
  "use strict";
  const c = window.PORTFOLIO_CONTENT;
  const esc = s => String(s).replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
  const projectIcons = [
    `<svg viewBox="0 0 120 100" aria-hidden="true">
      <g stroke="#293f49" stroke-width="2" stroke-linejoin="round">
        <path d="M27 15l64 7-8 69-63-8Z" fill="#caddde"/>
        <path d="M18 9l65 4-5 70-64-6Z" fill="#f6f0e4"/>
        <path d="M18 9l65 4-2 13-64-5Z" fill="#a34b5c"/>
        <path d="M27 36l12 1m-13 9l12 1m-14 9l13 1M48 37l24 2m-25 8l20 2m-22 8l25 2" fill="none" stroke="#7c9294" stroke-linecap="round"/>
        <path d="M25 33l4 5 8-9M24 45l4 5 8-9M23 57l4 5 8-9" fill="none" stroke="#527f86" stroke-linecap="round"/>
        <path d="M77 65l29-22 7 8-28 24-12 5Z" fill="#e4b65a"/>
        <path d="M106 43l7 8 4-6-7-8Z" fill="#a34b5c"/>
        <path d="M85 75l-12 5 4-12Z" fill="#e7ceb2"/>
        <path d="M20 10l61 4" stroke="#fcf7ec" stroke-width="1.5"/>
      </g>
    </svg>`,
    `<svg viewBox="0 0 120 100" aria-hidden="true">
      <g stroke="#293f49" stroke-width="2" stroke-linejoin="round">
        <path d="M8 36l37-7 6 44-37 7Z" fill="#527f86"/>
        <path d="M13 40l28-6 4 29-28 6Z" fill="#caddde"/>
        <path d="M18 47l5-1m10-2l5-1M20 58l17-4" fill="none" stroke-linecap="round"/>
        <path d="M24 31l-2-11 12-3" fill="none" stroke-linecap="round"/>
        <circle cx="22" cy="18" r="4" fill="#e4b65a"/>
        <path d="M76 26l36 8-7 44-37-8Z" fill="#a34b5c"/>
        <path d="M79 34l26 6-4 27-27-6Z" fill="#e7ceb2"/>
        <path d="M82 43l5 1m9 2l5 1M81 54l17 4" fill="none" stroke-linecap="round"/>
        <path d="M94 29l3-12-11-4" fill="none" stroke-linecap="round"/>
        <circle cx="98" cy="15" r="4" fill="#e4b65a"/>
        <path d="M53 38h15v12h12v15H68v12H53V65H41V50h12Z" fill="#f6f0e4"/>
        <path d="M54 40h12" stroke="#fcf7ec"/>
        <path d="M45 30l9-8m20 1l-8-8M45 80l10 6m18-5l-8 7" fill="none" stroke="#e4b65a" stroke-linecap="round"/>
      </g>
    </svg>`,
    `<svg viewBox="0 0 120 100" aria-hidden="true">
      <g stroke="#293f49" stroke-width="2" stroke-linejoin="round">
        <path d="M10 34l29-12 32 10 32-11 5 55-32 12-31-10-30 10Z" fill="#e4b65a"/>
        <path d="M39 22l7 56 30 10-5-56Z" fill="#f0dfc8"/>
        <path d="M10 34l29-12 7 56-31 10Z" fill="#d7dba9"/>
        <path d="M76 88l-5-56 32-11 5 55Z" fill="#a9c5bd"/>
        <path d="M20 66q23-25 42-12t34-13" fill="none" stroke="#a34b5c" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
        <path d="M68 9C54 9 47 19 49 31c2 14 20 28 20 28s19-17 19-31C88 17 80 9 68 9Z" fill="#a34b5c"/>
        <circle cx="68" cy="27" r="8" fill="#f6f0e4"/>
        <path d="M53 19q8-9 18-6" fill="none" stroke="#e9a2a5" stroke-linecap="round"/>
        <path d="M13 35l25-11M79 33l23-9" fill="none" stroke="#fcf7ec" stroke-width="1.5"/>
      </g>
    </svg>`
  ];

  document.getElementById('intro-full').textContent = c.intro;
  document.getElementById('about-full').textContent = c.about;
  document.getElementById('traits').innerHTML = c.traits.map(t => '<span>' + esc(t.split(' · ')[0]) + '</span>').join('');
  document.getElementById('projects').innerHTML = c.projects.map((p, i) => `<article class="project">
    <div class="project-side">
      <div class="project-icon">${projectIcons[i]}</div>
      <div class="project-label">${['AI Exam', 'SPC', 'G3'][i]}</div>
      <p>${esc(p.period)}<br>${esc(p.status)}</p>
    </div>
    <div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      ${p.award ? `<p class="award">${esc(p.award)}</p>` : ''}
      <details><summary>展开我的工作</summary><ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
      ${p.href ? `<a class="project-link" href="${esc(p.href)}">${i ? '查看代码仓库' : '访问项目'}</a>` : ''}
    </div>
  </article>`).join('');
  document.getElementById('courses').innerHTML = c.academics.courses.map(t => `<div class="course"><span>${esc(t.name)}</span><strong>${t.score}</strong></div>`).join('');
  document.getElementById('skills').innerHTML = c.skills.map(t => `<div class="skill"><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p><div class="tags">${t.tags.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('');
  document.getElementById('recognition').innerHTML = c.recognition.map(t => `<div class="honor"><time>${esc(t.year)}</time><span>${esc(t.title)}</span><strong>${esc(t.result)}</strong></div>`).join('');

  document.querySelector('.portrait img').src = c.avatar;
  document.querySelectorAll('[data-stat]').forEach(el => el.textContent = c.academics[el.dataset.stat]);
  document.getElementById('english').textContent = `英语水平：${c.academics.english}`;
  document.getElementById('academic-honors').textContent = c.academics.honors;
  document.querySelector('.contact-info').innerHTML = `<a href="mailto:${esc(c.email)}"><span>邮箱</span>${esc(c.email)}</a><a href="${esc(c.github)}"><span>GitHub</span>${esc(c.github.replace(/^https?:\/\//, ''))}</a><a href="tel:${esc(c.phone)}"><span>电话</span>${esc(c.phone)}</a><p><span>QQ</span>${esc(c.qq)}</p>`;
  document.querySelector('.hello').href = `mailto:${c.email}`;
  document.getElementById('year').textContent = new Date().getFullYear();
  const backTop = document.querySelector('.back-top');
  const updateBackTop = () => { backTop.hidden = window.scrollY < 480; };
  window.addEventListener('scroll', updateBackTop, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
  updateBackTop();
})();
