/* =====================================================
   FeydaLink Interactive MVP — Master 2 Marketing Digital
   Données fictives de démonstration (Marché Algérien)
   i18n : FR / EN / AR (voir i18n.js, data.js, chat.js)
   ===================================================== */

const STATE = {
  view: 'landing', // 'landing' | 'app'
  tab: 'dashboard',
  role: 'entreprise',
  billingAnnual: false,
  missionSubTab: 'missions',
  supplierFilter: { q: '', cat: 'all', wilaya: 'all', verifiedOnly: false },
  missionFilter: { q: '', domain: 'all' },
  quotesSent: [],
  appliedMissions: [],
  bookedCourses: [],
  quiz: { step: 0, answers: [], finished: false, score: null },
  selectedThread: 0,
  ga4Events: [],
  activePlan: 'Starter Entreprise (Essai)',
  bppData: null,
};

/* ================= ANALYTICS (GA4 DEMO) ================= */
function trackEvent(name, type, params = {}) {
  const now = new Date();
  const ts = now.toTimeString().slice(0, 8);
  STATE.ga4Events.unshift({ name, type, params, ts });
  if (STATE.ga4Events.length > 35) STATE.ga4Events.pop();
  const c = document.getElementById('ga4Counter');
  if (c) c.textContent = STATE.ga4Events.length;
  renderGA4Log();
}

function renderGA4Log() {
  const log = document.getElementById('ga4Log');
  if (!log) return;
  if (!STATE.ga4Events.length) {
    log.innerHTML = `<div class="text-muted" style="font-size:12px;">${t('ga4.empty')}</div>`;
    return;
  }
  log.innerHTML = STATE.ga4Events.map(ev => `
    <div class="ga4-item ${ev.type === 'macro' ? 'macro' : ''}">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="color:${ev.type === 'macro' ? 'var(--green)' : 'var(--amber)'}">${ev.name}</strong>
        <span class="text-muted">${ev.ts}</span>
      </div>
      <div style="margin-top:3px;color:var(--text-secondary);">
        [${ev.type.toUpperCase()}] ${Object.entries(ev.params).map(([k,v]) => `${k}=${v}`).join(' · ') || 'role=' + STATE.role}
      </div>
    </div>
  `).join('');
}

function toggleGA4() {
  document.getElementById('ga4Drawer').classList.toggle('hidden');
  renderGA4Log();
}

function toast(msg) {
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3200);
}

/* ================= NAVIGATION ================= */
function showLanding() {
  STATE.view = 'landing';
  document.getElementById('landingView').classList.remove('hidden');
  document.getElementById('appShell').classList.add('hidden');
  window.scrollTo(0, 0);
}

function openApp(tab = 'dashboard') {
  STATE.view = 'app';
  document.getElementById('landingView').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  navigate(tab);
  trackEvent('mvp_demo_opened', 'micro', { start_tab: tab });
}

function openAppAs(role, tab = 'dashboard') {
  STATE.role = role;
  document.getElementById('roleSelect').value = role;
  openApp(tab);
  toast(`${t('toast.role')} ${ROLES[role].name}`);
}

function setRole(role) {
  STATE.role = role;
  trackEvent('role_switched', 'micro', { role });
  toast(`${t('toast.switched')} ${ROLES[role].name}`);
  render();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function tabTitle(tab) {
  return t('tab.' + tab) || 'FeydaLink';
}

function navigate(tab) {
  STATE.tab = tab;
  document.getElementById('sidebar').classList.remove('open');
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.getElementById('pageTitle').textContent = tabTitle(tab);
  trackEvent('page_view', 'micro', { screen: tab });
  render();
  window.scrollTo(0, 0);
}

/* ================= MODALS ================= */
function openModal(html) {
  document.getElementById('modalBox').innerHTML = html;
  document.getElementById('modalBackdrop').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
  document.getElementById('modalBox').innerHTML = '';
}

/* ================= RENDER VIEWS ================= */
function render() {
  document.getElementById('navMissionsCount').textContent = MISSIONS.length;
  document.getElementById('navQuotesCount').textContent = SUPPLIERS.length;
  const root = document.getElementById('appContent');
  switch (STATE.tab) {
    case 'dashboard': root.innerHTML = renderDashboard(); break;
    case 'suppliers': root.innerHTML = renderSuppliers(); break;
    case 'missions': root.innerHTML = renderMissions(); break;
    case 'academy': root.innerHTML = renderAcademy(); break;
    case 'bpp': root.innerHTML = renderBPP(); break;
    case 'messages': root.innerHTML = renderMessages(); break;
    case 'pricing': root.innerHTML = renderPricing(); break;
  }
  if (STATE.tab === 'academy') {
    if (COMP.step === 'idle') compStart(); else compRender();
  }
}

function renderDashboard() {
  const r = ROLES[STATE.role];
  const kpis = r.kpis.map(k => ({ label: L(k.label), value: L(k.value), sub: L(k.sub), highlight: k.highlight }));
  if (STATE.role === 'freelance' && STATE.quiz.score !== null) {
    kpis[3].value = `${STATE.quiz.score}%`;
    kpis[3].sub = t('dash.badge_added');
  }
  if (STATE.role === 'entreprise' && STATE.quotesSent.length) {
    kpis[1].value = String(7 + STATE.quotesSent.length);
    kpis[1].sub = t('dash.quotes_session').replace('{n}', STATE.quotesSent.length);
  }

  return `
    <div class="card" style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;border-left:4px solid var(--orange);">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="badge badge-green">✓ ${L(r.badge)}</span>
          <span class="badge badge-neutral">${t('side.zone')}</span>
        </div>
        <h2 style="font-family:var(--font-display);margin:4px 0 2px;font-size:22px;">${r.name}</h2>
        <div class="text-sec" style="font-size:13px;">${L(r.user)} · ${t('dash.phase')}</div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-secondary" onclick="navigate('bpp')">${t('dash.gen_bpp')}</button>
        <button class="btn btn-primary" onclick="navigate('${r.quickAction.tab}')">${L(r.quickAction.label)} →</button>
      </div>
    </div>

    <div class="kpi-grid">
      ${kpis.map(k => `
        <div class="kpi-card ${k.highlight ? 'highlight' : ''}">
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-value">${k.value}</div>
          <div class="kpi-sub">${k.sub}</div>
        </div>
      `).join('')}
    </div>

    <div class="grid-12">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="font-family:var(--font-display);margin:0;font-size:16px;">${t('dash.recent')}</h3>
          <span class="mono text-muted" style="font-size:11px;">${t('dash.demo_session')}</span>
        </div>
        <div class="activity-list">
          ${STATE.quotesSent.map(q => `
            <div class="activity-row">
              <span class="activity-dot green"></span>
              <div>
                <strong>${t('dash.quote_sent')} ${q.supplier}</strong>
                <div class="text-sec" style="font-size:12px;">${t('dash.qty')} ${q.qty} · « ${q.note} »</div>
              </div>
              <span class="badge badge-green" style="margin-left:auto;">${t('dash.sent')}</span>
            </div>
          `).join('')}
          ${STATE.appliedMissions.map(id => {
            const m = MISSIONS.find(x => x.id === id);
            return m ? `
              <div class="activity-row">
                <span class="activity-dot green"></span>
                <div>
                  <strong>${t('dash.applied')} ${L(m.title)}</strong>
                  <div class="text-sec" style="font-size:12px;">${m.company} · ${t('dash.budget')} ${m.budget}</div>
                </div>
                <span class="badge badge-orange" style="margin-left:auto;">${t('dash.pending')}</span>
              </div>` : '';
          }).join('')}
          <div class="activity-row">
            <span class="activity-dot"></span>
            <div>
              <strong>Maghreb Pack Solutions</strong> ${t('dash.reply')}
              <div class="text-muted" style="font-size:11.5px;">${t('dash.indicative')}</div>
            </div>
            <button class="btn btn-ghost btn-sm" style="margin-left:auto;" onclick="navigate('messages')">${t('dash.open')}</button>
          </div>
          <div class="activity-row">
            <span class="activity-dot"></span>
            <div>
              <strong>Yasmine Benali</strong> ${t('dash.applied2')}
              <div class="text-muted" style="font-size:11.5px;">${t('dash.ae')}</div>
            </div>
            <button class="btn btn-ghost btn-sm" style="margin-left:auto;" onclick="navigate('missions')">${t('dash.view')}</button>
          </div>
          <div class="activity-row">
            <span class="activity-dot green"></span>
            <div>
              <strong>${t('dash.compliance')}</strong> — ${t('dash.compliance2')}
              <div class="text-muted" style="font-size:11.5px;">${t('dash.compliance3')}</div>
            </div>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="mono text-orange" style="font-size:10.5px;letter-spacing:0.1em;text-transform:uppercase;">${t('dash.funnel')}</div>
          <h3 style="font-family:var(--font-display);margin:6px 0 12px;font-size:16px;">${t('dash.checklist')}</h3>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;">
            <div style="display:flex;justify-content:space-between;"><span>${t('dash.step1')}</span><span class="text-green">${t('dash.done')}</span></div>
            <div style="display:flex;justify-content:space-between;"><span>${t('dash.step2')}</span><span class="${STATE.quotesSent.length ? 'text-green' : 'text-orange'}">${STATE.quotesSent.length ? t('dash.done') : t('dash.todo')}</span></div>
            <div style="display:flex;justify-content:space-between;"><span>${t('dash.step3')}</span><span class="${STATE.quiz.finished ? 'text-green' : 'text-orange'}">${STATE.quiz.finished ? '✓ ' + STATE.quiz.score + '%' : t('dash.todo')}</span></div>
            <div style="display:flex;justify-content:space-between;"><span>${t('dash.step4')}</span><span class="${STATE.bppData ? 'text-green' : 'text-orange'}">${STATE.bppData ? t('dash.generated') : t('dash.todo')}</span></div>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${25 + (STATE.quotesSent.length ? 25 : 0) + (STATE.quiz.finished ? 25 : 0) + (STATE.bppData ? 25 : 0)}%"></div>
          </div>
          <p class="text-muted" style="font-size:11.5px;margin:0;">${t('dash.ga4_note')}</p>
        </div>

        <div class="card-orange">
          <div class="mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;font-weight:600;">${t('dash.offer_kicker')}</div>
          <div style="font-family:var(--font-display);font-size:20px;font-weight:700;margin:6px 0;">${t('dash.offer_title')}</div>
          <p style="font-size:12.5px;margin:0 0 12px;opacity:0.86;">${t('dash.offer_desc')}</p>
          <button class="role-pill-dark" onclick="navigate('pricing')">${t('dash.offer_cta')}</button>
        </div>
      </div>
    </div>
  `;
}

function renderSuppliers() {
  const { q, cat, wilaya, verifiedOnly } = STATE.supplierFilter;
  const cats = ['all', 'emballage', 'livraison', 'impression', 'it', 'textile'];
  const wilayas = ['all', 'Alger', 'Oran', 'Blida', 'Constantine', 'Béjaïa'];

  const list = SUPPLIERS.filter(s => {
    if (cat !== 'all' && s.category !== cat) return false;
    if (wilaya !== 'all' && s.wilaya !== wilaya) return false;
    if (verifiedOnly && !s.verified) return false;
    if (q && !(s.name + L(s.desc) + s.tags.map(x => L(x)).join(' ')).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return `
    <div class="filter-bar">
      <input class="input" style="flex:1;min-width:200px;" placeholder="${t('sup.search_ph')}" value="${q}" onchange="STATE.supplierFilter.q=this.value;render();" />
      <select class="select" onchange="STATE.supplierFilter.cat=this.value;trackEvent('supplier_filter','micro',{category:this.value});render();">
        ${cats.map(c => `<option value="${c}" ${cat===c?'selected':''}>${t('sup.cat')} ${c==='all' ? t('sup.all') : L(CATEGORIES[c])}</option>`).join('')}
      </select>
      <select class="select" onchange="STATE.supplierFilter.wilaya=this.value;render();">
        ${wilayas.map(w => `<option value="${w}" ${wilaya===w?'selected':''}>${t('sup.wilaya')} ${w==='all' ? t('sup.allw') : w}</option>`).join('')}
      </select>
      <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--text-secondary);cursor:pointer;">
        <input type="checkbox" ${verifiedOnly?'checked':''} onchange="STATE.supplierFilter.verifiedOnly=this.checked;render();" />
        ${t('sup.verified_only')}
      </label>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <span class="text-sec" style="font-size:13px;"><strong>${list.length}</strong> ${t('sup.count')}</span>
      <span class="text-muted mono" style="font-size:11px;">${t('sup.indicative')}</span>
    </div>

    <div class="grid-3">
      ${list.map(s => `
        <article class="entity-card">
          <div class="entity-head">
            <div style="display:flex;gap:11px;align-items:center;">
              <div class="avatar">${s.initials}</div>
              <div>
                <h3 class="entity-title">${s.name}</h3>
                <div class="entity-meta">${L(CATEGORIES[s.category])} · ${s.wilaya}</div>
              </div>
            </div>
            ${s.verified
              ? `<span class="badge badge-green">✓ CNRC</span>`
              : `<span class="badge badge-neutral">${t('sup.pending')}</span>`}
          </div>
          <p class="text-sec" style="font-size:12.8px;margin:0;">${L(s.desc)}</p>
          <div class="tag-list">${s.tags.map(x => `<span class="tag">${L(x)}</span>`).join('')}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:var(--bg-elevated);padding:10px;border-radius:8px;font-size:11.5px;">
            <div><span class="text-muted">${t('sup.moq')}</span> <strong>${s.moq}</strong></div>
            <div><span class="text-muted">${t('sup.delay')}</span> <strong>${s.delay}</strong></div>
            <div style="grid-column:1/-1;"><span class="text-muted">${t('sup.price')}</span> <strong class="text-orange">${s.priceRange}</strong></div>
          </div>
          <div class="entity-foot">
            <span class="mono" style="font-size:12px;">★ ${s.rating} <span class="text-muted">(${s.reviews} ${t('sup.reviews')})</span></span>
            <button class="btn btn-primary btn-sm" onclick="openQuoteModal('${s.id}')">${t('sup.quote')}</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function openQuoteModal(id) {
  const s = SUPPLIERS.find(x => x.id === id);
  openModal(`
    <div class="modal-head">
      <h3>${t('quote.title')} ${s.name}</h3>
      <button class="close-btn" onclick="closeModal()">×</button>
    </div>
    <p class="text-sec" style="font-size:12.5px;margin-top:0;">${t('quote.rc')} <span class="mono">${s.rc}</span> · ${t('quote.wilaya')} ${s.wilaya} · ${t('sup.moq')} ${s.moq}</p>
    <form onsubmit="submitQuote(event, '${s.name.replace(/'/g, "\\'")}')">
      <div class="form-group">
        <label>${t('quote.qty')}</label>
        <input id="qQty" class="input" required value="300 unités" />
      </div>
      <div class="form-group">
        <label>${t('quote.delivery_wilaya')}</label>
        <select id="qWilaya" class="select">
          <option>Alger (16)</option><option>Oran (31)</option><option>Blida (09)</option><option>Constantine (25)</option><option>Sétif (19)</option>
        </select>
      </div>
      <div class="form-group">
        <label>${t('quote.note')}</label>
        <textarea id="qNote" class="textarea" required>Besoin de devis avec facture NIF/RC et délai de livraison sur Alger.</textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-ghost" onclick="closeModal()">${t('quote.cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('quote.send')}</button>
      </div>
    </form>
  `);
}

function submitQuote(e, supplier) {
  e.preventDefault();
  const qty = document.getElementById('qQty').value;
  const note = document.getElementById('qNote').value;
  STATE.quotesSent.unshift({ supplier, qty, note });
  trackEvent('quote_requested', 'macro', { supplier: supplier.split(' ')[0], qty });
  closeModal();
  toast(`${t('quote.sent_toast')} ${supplier}`);
  render();
}

function renderMissions() {
  const domains = ['all', 'marketing', 'design', 'dev', 'contenu'];
  const list = MISSIONS.filter(m => {
    if (STATE.missionFilter.domain !== 'all' && m.category !== STATE.missionFilter.domain) return false;
    if (STATE.missionFilter.q && !(L(m.title) + L(m.desc) + m.company).toLowerCase().includes(STATE.missionFilter.q.toLowerCase())) return false;
    return true;
  });

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div class="tabs">
        <button class="tab-btn ${STATE.missionSubTab==='missions'?'active':''}" onclick="STATE.missionSubTab='missions';render();">${t('mis.tab1')} (${MISSIONS.length})</button>
        <button class="tab-btn ${STATE.missionSubTab==='talents'?'active':''}" onclick="STATE.missionSubTab='talents';render();">${t('mis.tab2')} (${FREELANCES.length})</button>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openPublishMissionModal()">${t('top.publish')}</button>
    </div>

    ${STATE.missionSubTab === 'missions' ? `
      <div class="filter-bar">
        <input class="input" style="flex:1;min-width:200px;" placeholder="${t('mis.search_ph')}" value="${STATE.missionFilter.q}" onchange="STATE.missionFilter.q=this.value;render();" />
        <select class="select" onchange="STATE.missionFilter.domain=this.value;render();">
          ${domains.map(d => `<option value="${d}" ${STATE.missionFilter.domain===d?'selected':''}>${t('mis.domain')} ${d==='all' ? t('sup.all') : L(CATEGORIES[d])}</option>`).join('')}
        </select>
      </div>
      <div class="grid-2">
        ${list.map(m => {
          const applied = STATE.appliedMissions.includes(m.id);
          return `
            <article class="entity-card">
              <div class="entity-head">
                <div>
                  <span class="badge badge-orange" style="margin-bottom:6px;">${L(CATEGORIES[m.category])}</span>
                  <h3 class="entity-title">${L(m.title)}</h3>
                  <div class="entity-meta">${m.company} · ${m.wilaya} · ${m.duration}</div>
                </div>
                <span class="badge badge-green">${t('mis.verified')}</span>
              </div>
              <p class="text-sec" style="font-size:12.8px;margin:0;">${L(m.desc)}</p>
              <div class="tag-list">${m.tags.map(x => `<span class="tag">${L(x)}</span>`).join('')}</div>
              <div class="entity-foot">
                <div>
                  <div class="mono text-orange" style="font-size:15px;font-weight:700;">${m.budget}</div>
                  <div class="text-muted" style="font-size:11px;">${t('mis.level')} ${L(LEVELS[m.level])}</div>
                </div>
                ${applied
                  ? `<span class="badge badge-green">${t('mis.applied')}</span>`
                  : `<button class="btn btn-primary btn-sm" onclick="openApplyModal('${m.id}')">${t('mis.apply')}</button>`}
              </div>
            </article>`;
        }).join('')}
      </div>
    ` : `
      <div class="grid-2">
        ${FREELANCES.map(f => `
          <article class="entity-card">
            <div class="entity-head">
              <div style="display:flex;gap:12px;align-items:center;">
                <div class="avatar">${f.initials}</div>
                <div>
                  <h3 class="entity-title">${f.name}</h3>
                  <div class="entity-meta">${L(f.title)} · ${f.wilaya}</div>
                </div>
              </div>
              <span class="badge ${f.id.startsWith('fr-new-') ? 'badge-neutral' : 'badge-green'}">${f.id.startsWith('fr-new-') ? '' : '✓ '}${L(f.status)}</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-orange">${L(f.score)}</span>
              <span class="badge badge-neutral">${f.missionsDone} ${t('mis.portfolio_missions')}</span>
            </div>
            <div class="tag-list">${f.skills.map(s => `<span class="tag">${L(s)}</span>`).join('')}</div>
            <div class="entity-foot">
              <strong class="mono text-orange">${f.rate}</strong>
              <button class="btn btn-secondary btn-sm" onclick="openPortfolioModal('${f.id}')">${t('mis.view_portfolio')}</button>
            </div>
          </article>
        `).join('')}
      </div>
    `}
  `;
}

function openApplyModal(id) {
  const m = MISSIONS.find(x => x.id === id);
  openModal(`
    <div class="modal-head">
      <h3>${t('apply.title')}</h3>
      <button class="close-btn" onclick="closeModal()">×</button>
    </div>
    <div style="margin-bottom:14px;">
      <strong>${L(m.title)}</strong>
      <div class="text-muted" style="font-size:12px;">${m.company} · ${t('apply.budget')} ${m.budget}</div>
    </div>
    <form onsubmit="submitApplication(event,'${m.id}')">
      <div class="form-group">
        <label>${t('apply.price_label')}</label>
        <input class="input" required value="${m.budget}" />
      </div>
      <div class="form-group">
        <label>${t('apply.msg')}</label>
        <textarea class="textarea" required>Bonjour, je dispose d’une expérience similaire et d’un badge de compétences vérifié sur FeydaLink. Disponible pour démarrer cette semaine.</textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-ghost" onclick="closeModal()">${t('quote.cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('apply.confirm')}</button>
      </div>
    </form>
  `);
}

function submitApplication(e, id) {
  e.preventDefault();
  if (!STATE.appliedMissions.includes(id)) STATE.appliedMissions.push(id);
  trackEvent('mission_applied', 'macro', { mission_id: id });
  closeModal();
  toast(t('apply.toast'));
  render();
}

function openPortfolioModal(id) {
  const f = FREELANCES.find(x => x.id === id);
  trackEvent('portfolio_viewed', 'micro', { freelance: f.name.split(' ')[0] });
  openModal(`
    <div class="modal-head">
      <h3>${t('port.title')} ${f.name}</h3>
      <button class="close-btn" onclick="closeModal()">×</button>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      <span class="badge ${f.id.startsWith('fr-new-') ? 'badge-neutral' : 'badge-green'}">${f.id.startsWith('fr-new-') ? '' : '✓ '}${L(f.status)}</span>
      <span class="badge badge-orange">${L(f.score)}</span>
      <span class="badge badge-neutral">${f.wilaya}</span>
    </div>
    <p class="text-sec" style="font-size:13px;">${L(f.title)} · ${t('port.rate')} <strong class="text-orange">${f.rate}</strong></p>
    <h4 style="font-size:12px;text-transform:uppercase;color:var(--text-muted);font-family:var(--font-mono);margin:16px 0 8px;">${t('port.missions')}</h4>
    <div class="activity-list" style="margin-bottom:18px;">
      ${f.portfolio.map(p => `
        <div class="activity-row">
          <span class="activity-dot green"></span>
          <div>
            <strong>${L(p.title)}</strong>
            <div class="text-sec" style="font-size:12px;">${t('port.result')} ${L(p.result)}</div>
          </div>
        </div>
      `).join('') || `<div class="text-muted" style="font-size:12px;">—</div>`}
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;">
      <button class="btn btn-ghost" onclick="closeModal()">${t('port.close')}</button>
      <button class="btn btn-primary" onclick="closeModal();navigate('messages');toast('${t('port.toast')} ${f.name}');">${t('port.contact')}</button>
    </div>
  `);
}

function openPublishMissionModal() {
  openModal(`
    <div class="modal-head">
      <h3>${t('pub.title')}</h3>
      <button class="close-btn" onclick="closeModal()">×</button>
    </div>
    <form onsubmit="publishMission(event)">
      <div class="form-group">
        <label>${t('pub.mission_title')}</label>
        <input id="mTitle" class="input" required placeholder="${t('pub.title_ph')}" />
      </div>
      <div class="grid-2" style="gap:10px;">
        <div class="form-group">
          <label>${t('pub.domain')}</label>
          <select id="mDomain" class="select">
            ${['marketing','design','dev','contenu'].map(d => `<option value="${d}">${L(CATEGORIES[d])}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>${t('pub.budget')}</label>
          <input id="mBudget" class="input" required value="40 000 DZD" />
        </div>
      </div>
      <div class="form-group">
        <label>${t('pub.desc')}</label>
        <textarea id="mDesc" class="textarea" required placeholder="${t('pub.desc_ph')}"></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-ghost" onclick="closeModal()">${t('quote.cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('pub.publish')}</button>
      </div>
    </form>
  `);
}

function publishMission(e) {
  e.preventDefault();
  const title = document.getElementById('mTitle').value.trim();
  const domain = document.getElementById('mDomain').value;
  const budget = document.getElementById('mBudget').value.trim();
  const desc = document.getElementById('mDesc').value.trim();
  MISSIONS.unshift({
    id: 'mis-' + (MISSIONS.length + 1),
    title: { fr: escapeHtml(title), en: escapeHtml(title), ar: escapeHtml(title) },
    company: ROLES[STATE.role].name,
    wilaya: 'Alger (Remote)',
    category: domain,
    budget: escapeHtml(budget),
    duration: '2 semaines',
    level: 'tous',
    verified: true,
    desc: { fr: escapeHtml(desc), en: escapeHtml(desc), ar: escapeHtml(desc) },
    tags: [{ fr: L(CATEGORIES[domain]), en: L(CATEGORIES[domain]), ar: L(CATEGORIES[domain]) }, { fr: 'Nouvelle', en: 'New', ar: 'جديدة' }],
  });
  trackEvent('mission_published', 'macro', { domain });
  closeModal();
  STATE.missionSubTab = 'missions';
  navigate('missions');
  toast(t('pub.toast'));
}

/* ================= ACADEMY — ASSISTANT COMPÉTENCES ================= */
function renderAcademy() {
  return `
    <div class="card" style="margin-bottom:22px;border-top:3px solid var(--orange);">
      <div class="mono text-orange" style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;">${t('acad.kicker')}</div>
      <h3 style="font-family:var(--font-display);margin:0 0 4px;font-size:19px;">${t('acad.title')}</h3>
      <p class="text-sec" style="font-size:13px;margin:0 0 8px;">${t('acad.intro')}</p><p class="demo-note">${t('acad.demo_note')}</p>
      <div class="comp-chat">
        <div id="compMessages" class="bot-messages comp-messages"></div>
        <div id="compChips" class="bot-chips"></div>
        <form class="bot-input-bar" onsubmit="compSend(event)">
          <input id="compInput" class="input" style="flex:1;" placeholder="${t('acad.type_ph')}" />
          <button type="submit" class="btn btn-primary btn-sm">${t('acad.send')}</button>
        </form>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h3 style="font-family:var(--font-display);margin:0;font-size:18px;">${t('acad.courses_title')}</h3>
      <span class="text-muted mono" style="font-size:11px;">${t('acad.courses_sub')}</span>
    </div>

    <div class="grid-2">
      ${COURSES.map(c => {
        const booked = STATE.bookedCourses.includes(c.id);
        return `
          <article class="entity-card">
            <div class="entity-head">
              <div>
                <span class="badge badge-neutral" style="margin-bottom:6px;">${L(GAPS[c.gap])}</span>
                <h4 class="entity-title">${L(c.title)}</h4>
                <div class="entity-meta">${c.trainer} · ${L(c.format)}</div>
              </div>
              <span class="badge badge-orange">${L(LEVELS[c.level])}</span>
            </div>
            <p class="text-sec" style="font-size:12.8px;margin:0;">${L(c.desc)}</p>
            <div class="entity-foot">
              <strong class="mono text-orange">${c.price}</strong>
              ${booked
                ? `<span class="badge badge-green">${t('acad.booked')}</span>`
                : `<button class="btn btn-secondary btn-sm" onclick="bookCourse('${c.id}','${L(c.title).replace(/'/g,"\\'")}')">${t('acad.book')}</button>`}
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function bookCourse(id, title) {
  STATE.bookedCourses.push(id);
  trackEvent('training_interest_submitted', 'micro', { course_id: id });
  toast(`${t('acad.book_toast')} ${title} »`);
  render();
}

/* ================= BPP GENERATOR ================= */
function renderBPP() {
  const d = Object.fromEntries(Object.entries(STATE.bppData || BPP_DEFAULT[LANG]).map(([k, v]) => [k, escapeHtml(v)]));

  return `
    <div style="display:grid;grid-template-columns:minmax(0,0.95fr) minmax(0,1.25fr);gap:18px;align-items:start;" class="bpp-grid-wrap">
      <div class="card no-print">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <span class="badge badge-orange">BPP GENERATOR</span>
            <h3 style="font-family:var(--font-display);margin:6px 0 0;font-size:17px;">${t('bpp.params')}</h3>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="loadBPPExample()">${t('bpp.example')}</button>
        </div>
        <form onsubmit="generateBPP(event)">
          <div class="form-group">
            <label>${t('bpp.name')}</label>
            <input id="bName" class="input" required value="${d.name}" />
          </div>
          <div class="grid-2" style="gap:10px;">
            <div class="form-group">
              <label>${t('bpp.sector')}</label>
              <input id="bSector" class="input" required value="${d.sector}" />
            </div>
            <div class="form-group">
              <label>${t('bpp.wilaya')}</label>
              <input id="bWilaya" class="input" required value="${d.wilaya}" />
            </div>
          </div>
          <div class="form-group">
            <label>${t('bpp.target')}</label>
            <input id="bTarget" class="input" required value="${d.target}" />
          </div>
          <div class="form-group">
            <label>${t('bpp.problem')}</label>
            <textarea id="bProblem" class="textarea" required>${d.problem}</textarea>
          </div>
          <div class="form-group">
            <label>${t('bpp.solution')}</label>
            <textarea id="bSolution" class="textarea" required>${d.solution}</textarea>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div class="form-group">
              <label>${t('bpp.budget')}</label>
              <input id="bBudget" class="input" required value="${d.budget}" />
            </div>
            <div class="form-group">
              <label>${t('bpp.model')}</label>
              <input id="bModel" class="input" required value="${d.model}" />
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-block">${t('bpp.generate')}</button>
        </form>
      </div>

      <div>
        <div class="no-print" style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:10px;">
          <button class="btn btn-secondary btn-sm" onclick="copyBPP()">${t('bpp.copy')}</button>
          <button class="btn btn-primary btn-sm" onclick="window.print()">${t('bpp.print')}</button>
        </div>
        <div id="bppSheet" class="bpp-sheet">
          <div class="bpp-sheet-head">
            <div>
              <div style="font-family:var(--font-mono);font-size:10px;color:#ff5500;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">FEYDALINK · BUSINESS PROJECT PLAN (BPP)</div>
              <h3>${d.name}</h3>
              <div style="font-size:12px;color:#4b5563;margin-top:2px;">${d.sector} · ${t('bpp.zone')} ${d.wilaya}</div>
            </div>
            <div style="text-align:right;font-family:var(--font-mono);font-size:10.5px;color:#6b7280;white-space:nowrap;flex-shrink:0;">
              <div>${t('bpp.status')}</div>
              <div>${t('bpp.budget_lbl')} <strong>${d.budget}</strong></div>
            </div>
          </div>

          <div class="bpp-block-grid">
            <div class="bpp-block accent">
              <h4>${t('bpp.b1')}</h4>
              <p>${d.problem}</p>
            </div>
            <div class="bpp-block accent">
              <h4>${t('bpp.b2')}</h4>
              <p>${d.solution}</p>
            </div>
            <div class="bpp-block">
              <h4>${t('bpp.b3')}</h4>
              <p>${d.target}<br/><strong>${t('bpp.launch')}</strong> ${d.wilaya} ${t('bpp.before_ext')}</p>
            </div>
            <div class="bpp-block">
              <h4>${t('bpp.b4')}</h4>
              <p>${d.model}<br/><em>${t('bpp.hypo')}</em></p>
            </div>
            <div class="bpp-block">
              <h4>${t('bpp.b5')}</h4>
              <ul>
                <li>${t('bpp.b5_l1')}</li>
                <li>${t('bpp.b5_l2')}</li>
                <li>${t('bpp.b5_l3')}</li>
              </ul>
            </div>
            <div class="bpp-block">
              <h4>${t('bpp.b6')}</h4>
              <ul>
                <li>${t('bpp.b6_l1')}</li>
                <li>${t('bpp.b6_l2')}</li>
                <li>${t('bpp.b6_l3')}</li>
              </ul>
            </div>
          </div>

          <div style="background:#0b0e13;color:#fff;padding:11px 14px;border-radius:6px;display:flex;justify-content:space-between;align-items:center;font-size:11.5px;gap:10px;flex-wrap:wrap;">
            <span><strong>${t('bpp.next')}</strong> ${t('bpp.next2')}</span>
            <button class="btn btn-primary btn-sm no-print" onclick="navigate('suppliers')">${t('bpp.view_partners')}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function generateBPP(e) {
  e.preventDefault();
  STATE.bppData = {
    name: document.getElementById('bName').value.trim(),
    sector: document.getElementById('bSector').value.trim(),
    wilaya: document.getElementById('bWilaya').value.trim(),
    target: document.getElementById('bTarget').value.trim(),
    problem: document.getElementById('bProblem').value.trim(),
    solution: document.getElementById('bSolution').value.trim(),
    budget: document.getElementById('bBudget').value.trim(),
    model: document.getElementById('bModel').value.trim(),
  };
  trackEvent('bpp_generated', 'macro', { sector: STATE.bppData.sector.slice(0,16) });
  toast(t('bpp.toast_gen'));
  render();
}

function loadBPPExample() {
  STATE.bppData = { ...BPP_EXAMPLE[LANG] };
  toast(t('bpp.toast_ex'));
  render();
}

function copyBPP() {
  const txt = document.getElementById('bppSheet').innerText;
  navigator.clipboard?.writeText(txt).then(() => toast(t('bpp.toast_copy'))).catch(() => toast(t('bpp.toast_pdf')));
}

/* ================= PRICING & CHARGILY ================= */
function renderPricing() {
  const mult = STATE.billingAnnual ? 0.8 : 1;
  const fmt = n => Math.round(n * mult).toLocaleString('fr-FR');

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:20px;">
      <div>
        <span class="badge badge-orange">${t('price.badge')}</span>
        <h2 style="font-family:var(--font-display);margin:8px 0 4px;font-size:22px;">${t('price.title')}</h2>
        <p class="text-sec" style="margin:0;font-size:13px;">${t('price.sub')}</p>
      </div>
      <div class="tabs" style="margin:0;">
        <button class="tab-btn ${!STATE.billingAnnual?'active':''}" onclick="STATE.billingAnnual=false;render();">${t('price.monthly')}</button>
        <button class="tab-btn ${STATE.billingAnnual?'active':''}" onclick="STATE.billingAnnual=true;render();">${t('price.annual')}</button>
      </div>
    </div>

    <div class="pricing-grid">
      ${PLANS.map(p => {
        const priceLabel = typeof p.price === 'number' ? fmt(p.price) : p.price;
        const suffix = typeof p.price === 'number' ? t('price.per_month_star') : t('price.per_month');
        return `
        <div class="price-card ${p.featured ? 'featured' : ''}">
          <span class="badge ${p.featured ? 'badge-solid-orange' : 'badge-neutral'}" style="align-self:flex-start;">${L(p.tag)}</span>
          <h3 style="font-family:var(--font-display);margin:12px 0 2px;font-size:17px;">${L(p.name)}</h3>
          <div class="text-muted" style="font-size:12px;">${L(p.segment)}</div>
          <div class="price-amount">${priceLabel} <small>${suffix}</small></div>
          <ul class="price-features">
            ${p.features.map(f => `<li>${L(f)}</li>`).join('')}
          </ul>
          <button class="btn ${p.featured ? 'btn-primary' : 'btn-secondary'} btn-block" onclick="openCheckoutModal('${L(p.name)}','${priceLabel} ${suffix}')">${L(p.cta)}</button>
        </div>`;
      }).join('')}
    </div>

    <div class="card" style="margin-top:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div style="font-size:12.5px;color:var(--text-secondary);">
        <strong>${t('price.note_title')}</strong> ${t('price.note1')}<br/>
        <strong>${t('price.note2')}</strong> ${t('price.note2d')}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <span class="badge badge-neutral">CIB</span>
        <span class="badge badge-neutral">Edahabia</span>
        <span class="badge badge-neutral">BaridiMob</span>
        <span class="badge badge-neutral">Virement B2B</span>
      </div>
    </div>
  `;
}

let selectedPay = 'Edahabia (Chargily Pay)';
function openCheckoutModal(planName, priceLabel) {
  selectedPay = 'Edahabia (Chargily Pay)';
  trackEvent('subscription_checkout_started', 'macro', { plan: planName.split(' ')[0] });
  openModal(`
    <div class="modal-head">
      <h3>${t('pay.title')}</h3>
      <button class="close-btn" onclick="closeModal()">×</button>
    </div>
    <div style="background:var(--bg-elevated);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div class="text-muted" style="font-size:11px;">${t('pay.selected')}</div>
        <strong>${planName}</strong>
      </div>
      <div class="mono text-orange" style="font-size:16px;font-weight:700;">${priceLabel}</div>
    </div>
    <div style="font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">${t('pay.method')}</div>
    <div id="payMethods">
      ${PAY_METHODS.map((m, i) => `
        <button type="button" class="pay-method ${i===0?'selected':''}" onclick="pickPayMethod(this,'${m.name}')">
          <div>
            <strong style="font-size:13px;">${m.name}</strong>
            <div class="text-muted" style="font-size:11px;">${L(m.sub)}</div>
          </div>
          <span class="text-orange mono">●</span>
        </button>
      `).join('')}
    </div>
    <p class="text-muted" style="font-size:11px;margin:10px 0 14px;">${t('pay.demo')}</p>
    <div style="display:flex;justify-content:flex-end;gap:8px;">
      <button class="btn btn-ghost" onclick="closeModal()">${t('quote.cancel')}</button>
      <button class="btn btn-primary" onclick="confirmCheckout('${planName.replace(/'/g, "\\'")}')">${t('pay.simulate')}</button>
    </div>
  `);
}

function pickPayMethod(btn, name) {
  selectedPay = name;
  document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function confirmCheckout(planName) {
  STATE.activePlan = planName;
  trackEvent('subscription_activated_demo', 'macro', { plan: planName.split(' ')[0], method: selectedPay.split(' ')[0] });
  closeModal();
  toast(`${t('pay.toast')} ${planName} ${t('pay.via')} ${selectedPay}`);
}

/* ================= MESSAGES & KYC ================= */
function renderMessages() {
  const th = THREADS[STATE.selectedThread];
  return `
    <div class="chat-layout" style="margin-bottom:18px;">
      <div class="chat-list">
        <div style="padding:12px 14px;border-bottom:1px solid var(--border);font-family:var(--font-mono);font-size:10.5px;color:var(--text-muted);text-transform:uppercase;">${t('msg.convos')}</div>
        ${THREADS.map((x, i) => `
          <button class="chat-thread-btn ${i===STATE.selectedThread?'active':''}" onclick="STATE.selectedThread=${i};render();">
            <div class="avatar" style="width:36px;height:36px;font-size:12px;">${x.initials}</div>
            <div style="min-width:0;">
              <strong style="font-size:13px;display:block;">${x.partner}</strong>
              <span class="text-muted" style="font-size:11px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${L(x.role)}</span>
            </div>
          </button>
        `).join('')}
      </div>

      <div class="chat-window">
        <div class="chat-head">
          <div>
            <strong>${th.partner}</strong>
            <div class="text-muted" style="font-size:11.5px;">${L(th.role)}</div>
          </div>
          <span class="badge badge-green">${t('msg.verified_id')}</span>
        </div>
        <div style="background:var(--orange-soft);border-bottom:1px solid var(--orange-border);padding:7px 16px;font-size:11.5px;color:var(--amber);">
          ${t('msg.trust')}
        </div>
        <div class="chat-messages">
          ${th.messages.map(m => `
            <div class="bubble ${m.dir}">
              ${L(m.text)}
              <span class="bubble-time">${m.time}</span>
            </div>
          `).join('')}
        </div>
        <form class="chat-input-bar" onsubmit="sendChatMessage(event)">
          <input id="chatInput" class="input" style="flex:1;" placeholder="${t('msg.ph')}" required />
          <button type="submit" class="btn btn-primary btn-sm">${t('msg.send')}</button>
        </form>
      </div>
    </div>

    <div class="grid-3">
      <div class="card">
        <span class="badge badge-green">✓ ${t('msg.k1').split(' ').slice(0,1)[0]} 1</span>
        <h4 style="font-family:var(--font-display);margin:8px 0 4px;">${t('msg.k1')}</h4>
        <p class="text-sec" style="font-size:12px;margin:0;">${t('msg.k1d')}</p>
      </div>
      <div class="card">
        <span class="badge badge-green">✓ ${t('msg.k2').split(' ').slice(0,1)[0]} 2</span>
        <h4 style="font-family:var(--font-display);margin:8px 0 4px;">${t('msg.k2')}</h4>
        <p class="text-sec" style="font-size:12px;margin:0;">${t('msg.k2d')}</p>
      </div>
      <div class="card">
        <span class="badge badge-blue">${t('msg.k3')}</span>
        <h4 style="font-family:var(--font-display);margin:8px 0 4px;">${t('msg.k3')}</h4>
        <p class="text-sec" style="font-size:12px;margin:0;">${t('msg.k3d')}</p>
      </div>
    </div>
  `;
}

function sendChatMessage(e) {
  e.preventDefault();
  const inp = document.getElementById('chatInput');
  const txt = inp.value.trim();
  if (!txt) return;
  const now = new Date().toTimeString().slice(0, 5);
  THREADS[STATE.selectedThread].messages.push({ dir: 'out', time: now, text: { fr: escapeHtml(txt), en: escapeHtml(txt), ar: escapeHtml(txt) } });
  trackEvent('message_sent', 'micro', { thread_id: STATE.selectedThread });
  render();
}

// Init — applique la langue sauvegardée (FR / EN / AR + RTL)
setLang(LANG, true);
trackEvent('session_start', 'micro', { source: 'direct_demo', market: 'DZ' });
