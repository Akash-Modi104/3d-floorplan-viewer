// Unified Master-Page Views (v32): Gallery & Privacy Audit + Full Editable ₹ INR Cost BOQ
// Mounted directly inside index.html — ZERO separate HTML pages, ZERO iframes, ZERO Tailwind!
// Every "3D View" / "Photo 360°" button switches straight inside the live WebGL studio.

import {
  HOME_SQFT, SOURCES, BOQ_DATA, fmtINR, fmtLakh,
  getTier, setTier, getEffectiveBoqItem, setBoqOverride, clearBoqOverrides,
} from './catalog.js?v=37';

const CONCEPTS = [
  { cls: 'mv-hero', tag: 'Hero Concept · 2 Sinks', img: './renders/concept_kitchen_e.jpg?v=23', title: 'Modular Kitchen E', dim: "18' 5\" × 9' 8\"", desc: 'Two separate undermount SS304 sinks under both windows flanking the 4-burner hob & chimney, matte Evergreen Fog sage lowers, rift oak uppers, Calacatta quartz full-height backsplash, waterfall island & warm greige porcelain tiles.', focus: 'kitchen_sink2', pano: 'kitchen_e', boqQ: 'Kitchen' },
  { cls: 'mv-sm',   tag: 'Indian Spa · No Heater', img: './renders/concept_bath_d.jpg?v=23', title: 'Spa Bathroom D', dim: "8' 3\" × 8' 5\"", desc: '4-wall matte travertine, 46" fluted rift-oak vanity + 120 mm backlit mirror cabinet, sculpted 5\'0" tub, 750 mm bucket spout, fluted-glass South WC w/ jet spray, 25 L geyser hatch & non-electric brass towel bar.', focus: 'bath_vanity', pano: 'bath_d', boqQ: 'Bath' },
  { cls: 'mv-sm',   tag: '3-Zone Closet', img: './renders/pano_dressing_360.jpg?v=36', title: 'Walk-In Dressing', dim: "6' 2\" × 8' 5\"", desc: 'Light rift-oak boutique closet with luggage lofts, sliding suite entry (zero inward swing!), shifted Master door, freed NW backlit mirror + bouclé pouf, and 16-rib fluted frosted glass privacy screen.', focus: 'dressing_wardrobe', pano: 'dressing', boqQ: 'Wardrobe' },
  { cls: 'mv-sm',   tag: 'All-Tile Living', img: './renders/concept_tv_living.jpg?v=23', title: 'TV Living Room', dim: "11' 0\" × 22' 6\"", desc: '600×1200 mm cream limestone tiles, plush cream bouclé L-sectional sofa, nested marble/oak coffee tables, fluted walnut TV wall + 65" TV & reading nook.', focus: 'living_sofa', pano: 'tv_living' },
  { cls: 'mv-sm',   tag: 'Ergonomic WFH', img: './renders/concept_master_c.jpg?v=23', title: 'Master Bedroom C', dim: "14' 5\" × 12' 0\"", desc: 'Cream-sand travertine tiles (zero wood!), fluted walnut headboard + warm edge LEDs, double-drawer nightstands, ceiling pelmet & ergonomic workstation.', focus: 'master_bed', pano: 'master_c', boqQ: 'Master' },
  { cls: 'mv-sm',   tag: 'South Daylight', img: './renders/concept_study_b.jpg?v=23', title: 'Home Study B', dim: "11' 5\" × 8' 5\"", desc: 'High-back breathable mesh ergonomic chair, solid oak desk facing south window, curved monitor, bookcase & travertine floor.', focus: 'study_desk', pano: 'study_b', boqQ: 'Study' },
];

const CYCLES = [
  { cls: 'mv-hero', tag: 'Blender Cycles AgX · Hero', img: './renders/render_v20_hero_golden.jpg?v=23',  title: 'Exact 2D House — Golden-Hour Cutaway', dim: '1,430 sq ft', desc: 'True path-traced Cycles AgX cutaway of your entire measured 2D home with physical sky lighting and India-proof all-tile flooring across every room.' },
  { cls: 'mv-sm',   tag: 'Cycles · v21', img: './renders/render_v20_kitchen_eye.jpg?v=23',  title: 'Kitchen E (Eye-Level)', dim: "18' 5\" × 9' 8\"", desc: 'Enclosed Kitchen E showing both separate curved-faucet sinks, quartz backsplash, oak uppers & brass island pendant.', pano: 'kitchen_e' },
  { cls: 'mv-sm',   tag: 'Cycles · v36', img: './renders/pano_bath_d_360.jpg?v=36',     title: 'Indian Spa Bath D (360°)', dim: "8' 3\" × 8' 5\"", desc: 'Redesigned Bath D: sculpted 5\'0" travertine soaking tub, rain shower + bucket spout, 46" light oak vanity, mirror cabinet, fluted WC fin & zero electric heater.', pano: 'bath_d' },
  { cls: 'mv-sm',   tag: 'Cycles · v37', img: './renders/pano_dressing_360.jpg?v=37', title: 'Boutique Walk-In Dressing (360°)', dim: "6' 2\" × 8' 5\"", desc: 'Redesigned 3-door layout: zero-swing sliding entry, shifted Master C door, light rift-oak wardrobe + loft, cream bouclé pouf & fluted frosted glass screen.', pano: 'dressing' },
  { cls: 'mv-half', tag: 'Cycles · v21', img: './renders/render_v20_living_eye.jpg?v=23',   title: 'TV Living Room', dim: "11' 0\" × 22' 6\"", desc: 'Looking across the bouclé sectional, marble coffee tables & vertical fluted walnut TV wall inside the 11\'0" × 22\'6" hall.', pano: 'tv_living' },
];

export function mountGalleryView(container, hooks) {
  const renderCard = (c) => `
    <article class="mv-card ${c.cls}">
      <div class="mv-img-wrap">
        <img src="${c.img}" alt="${c.title}" loading="lazy" data-lb="${c.img}" />
        <span class="mv-float-tag">${c.tag}</span>
      </div>
      <div class="mv-cbody">
        <div class="mv-ctitle"><span>${c.title}</span><span class="mv-cdim">${c.dim}</span></div>
        <div class="mv-cdesc">${c.desc}</div>
        ${(c.focus || c.pano || c.boqQ) ? `<div class="mv-cfoot">
          ${c.focus ? `<button class="mv-chip" data-focus="${c.focus}">3D View →</button>` : ''}
          ${c.pano ? `<button class="mv-chip dark" data-pano="${c.pano}">★ Photo 360°</button>` : ''}
          ${c.boqQ ? `<button class="mv-chip" data-boq="${c.boqQ}">₹ BOQ</button>` : ''}
        </div>` : ''}
      </div>
    </article>`;

  container.innerHTML = `
    <div class="mv-inner">
      <div class="mv-hero-bento">
        <div class="mv-btile mv-span8">
          <div class="mv-kicker">Single Master App · Exact Measured 2D Plan</div>
          <h2>Photorealistic Gallery, Cycles 360° &amp; Privacy Audit</h2>
          <p class="mv-muted">AI-assisted real-furniture reference photos (explicitly labeled) alongside true path-traced <b>Blender Cycles AgX CAD renders</b>, <b>0% wooden flooring</b>, and verified privacy proofs.</p>
          <div class="mv-kpis-4">
            <div class="mv-mk"><div class="mv-mv">1,430</div><div class="mv-ml">Sq Ft Exact 2D</div></div>
            <div class="mv-mk"><div class="mv-mv">0%</div><div class="mv-ml">Wood Flooring</div></div>
            <div class="mv-mk"><div class="mv-mv">0.00%</div><div class="mv-ml">Room A Door Leak</div></div>
            <div class="mv-mk"><div class="mv-mv">0.0%</div><div class="mv-ml">Bath D Hall Leak</div></div>
          </div>
        </div>
        <div class="mv-btile mv-span4 mv-dark">
          <div>
            <div class="mv-kicker" style="color:#a3a3a3">Interactive Walkthrough</div>
            <h3 style="font-size:18px;margin-top:3px;color:#fff">Jump right into any room's story or 360° photo</h3>
            <p style="font-size:11.6px;color:rgba(255,255,255,0.78);margin-top:6px">Everything runs on this single page — zero reloads, live synced with the 3D scene and ₹ BOQ.</p>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:14px">
            <button class="mv-btn white" data-open-story="prologue">▶ Story Tour</button>
            <button class="mv-btn ghost-w" data-pano="tv_living">★ Photo 360°</button>
            <button class="mv-btn ghost-w" data-tab-switch="boq">₹ BOQ</button>
          </div>
        </div>
      </div>

      <div class="mv-sec-head">
        <h3>1. Live Blender Cycles AgX 360° Room Panoramas (7 Rooms!)</h3>
        <span class="mv-badge dark">True Ray-Traced Geometry · 0% Wood Floor</span>
      </div>
      <div class="mv-banner-dark">
        <div>
          <div class="mv-kicker" style="color:#a3a3a3">Interactive Equirectangular 360° Suite</div>
          <h4 style="font-size:17px;color:#fff;margin-top:2px">Step Inside All 7 Key Rooms — Drag 360°, Gyroscope &amp; ElevenLabs Hindi</h4>
          <p style="font-size:11.6px;color:rgba(255,255,255,0.8);margin-top:4px;max-width:700px">Switch cleanly between TV Living, Kitchen E, Master Bed C, Walk-In Dressing, Spa Bath D, Room A, and Study B — all path-traced directly from your measured model with 0% wooden flooring.</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:11px">
            <button class="mv-btn white" data-pano="tv_living">TV Living ★</button>
            <button class="mv-btn ghost-w" data-pano="kitchen_e">Kitchen E</button>
            <button class="mv-btn ghost-w" data-pano="master_c">Master C</button>
            <button class="mv-btn ghost-w" data-pano="dressing">Dressing</button>
            <button class="mv-btn ghost-w" data-pano="bath_d">Bath D</button>
            <button class="mv-btn ghost-w" data-pano="room_a">Room A</button>
            <button class="mv-btn ghost-w" data-pano="study_b">Study B</button>
          </div>
        </div>
      </div>

      <div class="mv-sec-head">
        <h3>2. Real-Furniture &amp; Lighting Concept Photos</h3>
        <span class="mv-badge">AI Concept Refs · Buyable Indian Silhouettes</span>
      </div>
      <div class="mv-bento">${CONCEPTS.map(renderCard).join('')}</div>

      <div class="mv-sec-head">
        <h3>3. Master Suite &amp; Room A Privacy Audits</h3>
        <span class="mv-badge dark">Verified Ray-Cast Proofs · Zero Collisions</span>
      </div>
      <div class="mv-audit-grid">
        <div class="mv-pcard"><span class="mv-pnum">Layer 1 · Dressing Entry</span><h4>Solid 2'9.5" Entry Door</h4><p>Replaced frosted glass strip with solid BWP walnut so corridor guests see zero silhouette or light leak.</p><button class="mv-chip" data-open-story="dressing">Open Dressing Story →</button></div>
        <div class="mv-pcard"><span class="mv-pnum">Layer 2 · Acoustic Suite</span><h4>Solid 3'0" Master Door</h4><p>Replaced leaky 5'3" French glass doors to block Dressing/Bath light &amp; corridor sound from Master Bed C.</p><button class="mv-chip" data-open-story="master_c">Open Master Story →</button></div>
        <div class="mv-pcard"><span class="mv-pnum">Layer 3 · Bath Baffle</span><h4>0.0% Hall → Bath D Leak</h4><p>0.82 m fluted walnut vestibule baffle mathematically drops open-door Bath D exposure from 78% → 0.0% (0 / 1,575 rays).</p><button class="mv-chip" data-open-story="bath_d">Open Bath D Story →</button></div>
        <div class="mv-pcard"><span class="mv-pnum">v28 · Room A Chicane</span><h4>0.00% Door → Bed &amp; Light</h4><p>2.04 m fluted walnut privacy wall hides 100% of bed, pillows &amp; 2400K lighting from the open 3'0" doorway (0 / 1,764 rays).</p><button class="mv-chip" data-open-story="room_a">Open Room A Story →</button></div>
        <div class="mv-pcard"><span class="mv-pnum">Kitchen E · Dual Sinks</span><h4>83.1" True Separation</h4><p>Two independent undermount SS304 sinks under separate north windows with 4.6 ft NKBA work triangle &amp; full quartz backsplash.</p><button class="mv-chip" data-open-story="kitchen_e">Open Kitchen Story →</button></div>
        <div class="mv-pcard"><span class="mv-pnum">Joint Family Safety</span><h4>~11 cm Spindles + Well Grill</h4><p>NBC child-safe stair balusters, brass nosing, lockable black steel Ø 8'8" well grill &amp; monsoon glass passage canopy.</p><button class="mv-chip" data-open-story="epilogue">Open Finale →</button></div>
      </div>

      <div class="mv-sec-head">
        <h3>4. Exact 2D-Matched Blender Cycles AgX CAD Renders</h3>
        <span class="mv-badge dark">True Ray-Traced CAD Geometry</span>
      </div>
      <div class="mv-bento">${CYCLES.map(renderCard).join('')}</div>
    </div>`;

  container.querySelectorAll('[data-lb]').forEach(img => {
    img.onclick = () => hooks.onLightbox?.(img.dataset.lb);
  });
  container.querySelectorAll('[data-focus]').forEach(b => {
    b.onclick = () => hooks.onFocusObject?.(b.dataset.focus);
  });
  container.querySelectorAll('[data-pano]').forEach(b => {
    b.onclick = () => hooks.onOpenPano?.(b.dataset.pano);
  });
  container.querySelectorAll('[data-boq]').forEach(b => {
    b.onclick = () => hooks.onOpenBoq?.(b.dataset.boq);
  });
  container.querySelectorAll('[data-open-story]').forEach(b => {
    b.onclick = () => hooks.onOpenStory?.(b.dataset.openStory);
  });
  container.querySelectorAll('[data-tab-switch]').forEach(b => {
    b.onclick = () => hooks.onSwitchView?.(b.dataset.tabSwitch);
  });
}

export function mountBoqView(container, hooks, initialQuery = '', initialItemId = '') {
  const TIER_LABELS = { budget: 'Value Tier', mid: 'Recommended', luxury: 'Luxury Tier' };
  let activeTier = getTier();
  let searchVal = initialQuery || '';
  let contPct = 0.10;
  let gstPct = 0;

  container.innerHTML = `
    <div class="mv-inner">
      <div class="mv-boq-kpis">
        <div class="mv-kpi grand">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <span class="mv-kl" style="color:#a3a3a3">Estimated Grand Total</span>
            <span class="mv-tier-chip" id="mb-tier-pill">${TIER_LABELS[activeTier]}</span>
          </div>
          <div class="mv-kv" id="mb-grand">—</div>
          <div class="mv-ks" id="mb-psf" style="color:rgba(255,255,255,0.8)">—</div>
        </div>
        <div class="mv-kpi"><div class="mv-kl">Materials &amp; Items</div><div class="mv-kv" id="mb-mat">—</div><div class="mv-ks">All-tile floors, paints, bath, kitchen &amp; LEDs</div></div>
        <div class="mv-kpi"><div class="mv-kl">Installation &amp; Labor</div><div class="mv-kv" id="mb-lab">—</div><div class="mv-ks">Tiling, painting, carpentry, plumbing</div></div>
        <div class="mv-kpi"><div class="mv-kl">Contingency + GST</div><div class="mv-kv" id="mb-tax">—</div><div class="mv-ks" id="mb-tax-sub">10% buffer</div></div>
      </div>

      <div class="mv-boq-mid">
        <div class="mv-btile">
          <div class="mv-kicker">Brand Tier, Tax, Search &amp; Export</div>
          <div class="mv-tier-cards">
            <button class="mv-tbtn ${activeTier==='budget'?'active':''}" data-btier="budget"><b>Value</b><small>Berger / Kajaria Eco</small></button>
            <button class="mv-tbtn ${activeTier==='mid'?'active':''}" data-btier="mid"><b>Recommended</b><small>Asian Paints / Jaquar / Carysil</small></button>
            <button class="mv-tbtn ${activeTier==='luxury'?'active':''}" data-btier="luxury"><b>Luxury</b><small>Kohler / Franke / Imported</small></button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <label style="font-size:11px;font-weight:600">Buffer <select id="mb-cont" class="mv-sel"><option value="0">0%</option><option value="0.05">5%</option><option value="0.10" selected>10%</option><option value="0.15">15%</option></select></label>
            <label style="font-size:11px;font-weight:600">GST <select id="mb-gst" class="mv-sel"><option value="0" selected>MRP / Excl. Extra (0%)</option><option value="0.18">+18% GST</option></select></label>
            <input id="mb-search" class="mv-search" type="search" value="${searchVal.replace(/"/g,'&quot;')}" placeholder="Search item, brand, room…" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="mv-btn dark" id="mb-csv">Export CSV</button>
            <button class="mv-btn" id="mb-print">Print / PDF</button>
            <button class="mv-btn" id="mb-reset">Reset Quotes</button>
            <button class="mv-btn" id="mb-back3d">← 3D Studio</button>
          </div>
          <div class="mv-notice"><b>Live Single Source of Truth:</b> Any Tier, Qty, or Rate edit here syncs instantaneously with the 15-parameter Object Inspector inside 3D Studio. Excludes civil structure (plot, RCC, brickwork, roof).</div>
        </div>
        <div class="mv-btile">
          <div class="mv-kicker">Cost Breakdown by Category</div>
          <div id="mb-bars" style="margin-top:4px"></div>
        </div>
      </div>

      <div id="mb-root"></div>
    </div>`;

  function draw() {
    const q = searchVal.toLowerCase().trim();
    const root = container.querySelector('#mb-root');
    root.innerHTML = '';
    let totalMat = 0, totalLab = 0;
    const catSums = [];

    BOQ_DATA.forEach(cat => {
      let catSum = 0;
      const rows = [];
      cat.items.forEach(raw => {
        const eff = getEffectiveBoqItem(raw[0], activeTier);
        catSum += eff.amount;
        if (eff.isLabor) totalLab += eff.amount; else totalMat += eff.amount;
        if (q && !(eff.name + ' ' + eff.spec + ' ' + cat.cat).toLowerCase().includes(q)) return;
        const srcLinks = (eff.sourceKeys || []).map(k => {
          const s = SOURCES[k];
          return s ? `<a class="mv-src" href="${s.url}" target="_blank" rel="noopener">↗ ${s.label}</a>` : '';
        }).join('');
        const view3d = eff.focusId
          ? `<button class="mv-chip dark" data-bfocus="${eff.focusId}">3D View →</button>`
          : '';
        rows.push(`
          <tr id="mb-row-${eff.id}">
            <td>
              <div class="mv-iname">${eff.hex ? `<span class="mv-sw" style="background:${eff.hex}"></span>` : ''}<span>${eff.name}</span>${eff.isLabor ? '<span class="mv-pill">Labor</span>' : ''}${eff.isEdited ? '<span class="mv-pill ed">Custom</span>' : ''}</div>
              <div class="mv-bspec">${eff.spec}</div>
              <div class="mv-brange">Market ref: ${eff.marketRange}</div>
              <div class="mv-cfoot">${srcLinks}${view3d}</div>
            </td>
            <td class="num"><input class="mv-qin" type="number" step="any" min="0" data-bid="${eff.id}" data-f="qty" value="${eff.qty}"></td>
            <td>${eff.unit}</td>
            <td class="num"><input class="mv-rin" type="number" step="any" min="0" data-bid="${eff.id}" data-f="rate" value="${eff.rate}"></td>
            <td class="num mv-amt">${fmtINR(eff.amount)}</td>
          </tr>`);
      });
      catSums.push({ name: cat.cat.replace(/^\d+\.\s*/, ''), sum: catSum });
      if (!rows.length) return;
      const block = document.createElement('section');
      block.className = 'mv-cat';
      block.innerHTML = `
        <div class="mv-cat-head"><h3>${cat.cat}</h3><div><b>${fmtINR(catSum)}</b> <span class="mv-muted">(${fmtLakh(catSum)})</span></div></div>
        <div class="mv-tbl-wrap"><table class="mv-tbl"><thead><tr><th style="width:50%">Item, Brand, Spec &amp; Sources</th><th class="num">Qty</th><th>Unit</th><th class="num">Rate (₹)</th><th class="num">Amount (₹)</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
      root.appendChild(block);
    });

    const sub = totalMat + totalLab;
    const cont = sub * contPct;
    const gst = (sub + cont) * gstPct;
    const grand = sub + cont + gst;
    container.querySelector('#mb-mat').textContent = fmtLakh(totalMat);
    container.querySelector('#mb-lab').textContent = fmtLakh(totalLab);
    container.querySelector('#mb-tax').textContent = fmtLakh(cont + gst);
    container.querySelector('#mb-tax-sub').textContent = `${Math.round(contPct*100)}% buffer${gstPct ? ` + ${Math.round(gstPct*100)}% GST` : ' (excl. extra GST)'}`;
    container.querySelector('#mb-grand').textContent = fmtLakh(grand);
    container.querySelector('#mb-psf').textContent = `${fmtINR(grand / HOME_SQFT)} / sq ft (${HOME_SQFT} sq ft · all-tile)`;
    container.querySelector('#mb-tier-pill').textContent = TIER_LABELS[activeTier];

    const maxS = Math.max(1, ...catSums.map(c => c.sum));
    container.querySelector('#mb-bars').innerHTML = catSums.map(c => `
      <div class="mv-bar-row">
        <div style="font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.name}</div>
        <div class="mv-bar-track"><div class="mv-bar-fill" style="width:${(c.sum/maxS*100).toFixed(1)}%"></div></div>
        <div style="text-align:right;font-weight:750;font-variant-numeric:tabular-nums">${fmtLakh(c.sum)}</div>
      </div>`).join('');

    root.querySelectorAll('input[data-bid]').forEach(inp => {
      inp.addEventListener('change', (e) => {
        setBoqOverride(e.target.dataset.bid, { [e.target.dataset.f]: Math.max(0, parseFloat(e.target.value) || 0) });
        draw();
        hooks.onBoqChanged?.();
      });
    });
    root.querySelectorAll('[data-bfocus]').forEach(b => {
      b.onclick = () => hooks.onFocusObject?.(b.dataset.bfocus);
    });
  }

  container.querySelectorAll('[data-btier]').forEach(btn => {
    btn.onclick = () => {
      activeTier = btn.dataset.btier;
      setTier(activeTier);
      clearBoqOverrides();
      container.querySelectorAll('[data-btier]').forEach(x => x.classList.toggle('active', x.dataset.btier === activeTier));
      draw();
      hooks.onBoqChanged?.();
    };
  });
  container.querySelector('#mb-cont').onchange = (e) => { contPct = parseFloat(e.target.value) || 0; draw(); };
  container.querySelector('#mb-gst').onchange = (e) => { gstPct = parseFloat(e.target.value) || 0; draw(); };
  container.querySelector('#mb-search').oninput = (e) => { searchVal = e.target.value; draw(); };
  container.querySelector('#mb-print').onclick = () => window.print();
  container.querySelector('#mb-reset').onclick = () => { clearBoqOverrides(); draw(); hooks.onBoqChanged?.(); };
  container.querySelector('#mb-back3d').onclick = () => hooks.onSwitchView?.('studio');
  container.querySelector('#mb-csv').onclick = () => {
    const lines = ['Category,Item,Brand/Spec,Qty,Unit,Unit Rate INR,Amount INR,Type,Source URL'];
    BOQ_DATA.forEach(c => c.items.forEach(raw => {
      const eff = getEffectiveBoqItem(raw[0], activeTier);
      const esc = x => `"${String(x).replace(/"/g,'""')}"`;
      const srcUrl = eff.sourceKeys?.[0] ? SOURCES[eff.sourceKeys[0]]?.url || '' : '';
      lines.push([esc(c.cat), esc(eff.name), esc(eff.spec), eff.qty, esc(eff.unit), eff.rate, Math.round(eff.amount), eff.isLabor?'Labor':'Material', esc(srcUrl)].join(','));
    }));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' }));
    a.download = `modern_residence_cost_boq_${activeTier}.csv`;
    a.click();
  };

  draw();
  if (initialItemId) {
    const row = container.querySelector('#mb-row-' + initialItemId);
    if (row) {
      row.classList.add('mv-pulse');
      setTimeout(() => row.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      setTimeout(() => row.classList.remove('mv-pulse'), 3000);
    }
  }
}
