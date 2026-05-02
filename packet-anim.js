/* ═══════════════════════════════════════════════════════
   ANIMATED PACKET ENCAPSULATION
   A reusable component for showing PDU flow through OSI layers
═══════════════════════════════════════════════════════ */
window.buildPacketAnim = function(containerId, config){
  const c = document.getElementById(containerId);
  if(!c) return;
  const stages = config.stages; // [{layer, label, header, color, payload}]
  const W = 720, H = 380;

  c.innerHTML = `
    <div class="anim-wrap">
      <div class="anim-hd">
        <span class="anim-title">${config.title || 'Packet Encapsulation Animation'}</span>
        <div class="anim-ctrls">
          <button class="anim-btn" data-act="prev">◀ Prev</button>
          <button class="anim-btn primary" data-act="play">▶ Play</button>
          <button class="anim-btn" data-act="next">Next ▶</button>
          <button class="anim-btn" data-act="reset">↻ Reset</button>
        </div>
      </div>
      <div class="anim-stage">
        <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="anim-svg">
          ${stages.map((s,i)=>`
            <g class="layer-row" data-i="${i}" transform="translate(0,${30 + i*55})">
              <rect x="10" y="0" width="80" height="44" rx="5" fill="${s.color}" opacity="0.85"/>
              <text x="50" y="20" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="11" font-weight="700" fill="#fff">${s.layer}</text>
              <text x="50" y="34" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="9" fill="#fff" opacity="0.85">${s.layerSub||''}</text>
              <line x1="100" y1="22" x2="${W-20}" y2="22" stroke="#d4cfb8" stroke-dasharray="3,3" stroke-width="1"/>
            </g>
          `).join('')}
          <g id="${containerId}-pkt" transform="translate(110,30)" opacity="0">
            <g id="${containerId}-pkt-inner"></g>
          </g>
        </svg>
      </div>
      <div class="anim-info" id="${containerId}-info">
        <div class="anim-step">Step <span id="${containerId}-step">0</span> / ${stages.length}</div>
        <div class="anim-desc" id="${containerId}-desc">Click ▶ Play to begin the encapsulation animation</div>
      </div>
    </div>
  `;

  let step = 0;
  let playing = false;
  let timer = null;

  const pkt = document.getElementById(`${containerId}-pkt`);
  const inner = document.getElementById(`${containerId}-pkt-inner`);
  const stepEl = document.getElementById(`${containerId}-step`);
  const descEl = document.getElementById(`${containerId}-desc`);

  function render(s){
    stepEl.textContent = s;
    if(s === 0){
      pkt.setAttribute('opacity', '0');
      inner.innerHTML = '';
      descEl.innerHTML = 'Click <strong>▶ Play</strong> or <strong>Next ▶</strong> to start. Watch headers being appended as the PDU descends through each OSI layer.';
      c.querySelectorAll('.layer-row').forEach(r=>r.classList.remove('active'));
      return;
    }
    const stage = stages[s-1];
    // Highlight current row
    c.querySelectorAll('.layer-row').forEach(r=>r.classList.remove('active'));
    const row = c.querySelector(`.layer-row[data-i="${s-1}"]`);
    if(row) row.classList.add('active');

    // Position packet at this layer
    const yPos = 30 + (s-1)*55;
    pkt.setAttribute('transform', `translate(110, ${yPos})`);
    pkt.setAttribute('opacity', '1');

    // Build packet visual cumulatively
    let x = 0;
    let html = '';
    for(let i = 0; i < s; i++){
      const st = stages[i];
      const w = st.headerWidth || 60;
      const isNew = (i === s-1);
      html += `
        <g transform="translate(${x},0)" class="${isNew ? 'pdu-new' : 'pdu-old'}">
          <rect x="0" y="0" width="${w}" height="44" rx="3"
            fill="${st.color}" stroke="${isNew ? '#000' : 'none'}" stroke-width="${isNew ? 2 : 0}"
            opacity="${isNew ? 1 : 0.65}"/>
          <text x="${w/2}" y="18" text-anchor="middle" font-family="ui-monospace,Consolas,monospace"
            font-size="9" font-weight="700" fill="#fff">${st.headerLabel}</text>
          <text x="${w/2}" y="32" text-anchor="middle" font-family="ui-monospace,Consolas,monospace"
            font-size="8" fill="#fff" opacity="0.85">${st.headerSize}</text>
        </g>`;
      x += w + 1;
    }
    // Payload box at the end
    html += `
      <g transform="translate(${x},0)">
        <rect x="0" y="0" width="120" height="44" rx="3" fill="#5a5240" opacity="0.9"/>
        <text x="60" y="18" text-anchor="middle" font-family="ui-monospace,Consolas,monospace"
          font-size="9" font-weight="700" fill="#fff">PAYLOAD</text>
        <text x="60" y="32" text-anchor="middle" font-family="ui-monospace,Consolas,monospace"
          font-size="8" fill="#fff" opacity="0.85">${stage.payloadNote || ''}</text>
      </g>`;
    inner.innerHTML = html;

    descEl.innerHTML = `<strong>${stage.layer} → ${stage.headerLabel}:</strong> ${stage.desc}`;
  }

  function next(){
    if(step < stages.length){ step++; render(step); }
    else { stop(); }
  }
  function prev(){
    if(step > 0){ step--; render(step); }
  }
  function play(){
    if(playing){ stop(); return; }
    playing = true;
    c.querySelector('[data-act="play"]').textContent = '⏸ Pause';
    timer = setInterval(()=>{
      if(step >= stages.length){ stop(); return; }
      next();
    }, 1800);
  }
  function stop(){
    playing = false;
    clearInterval(timer);
    c.querySelector('[data-act="play"]').textContent = '▶ Play';
  }
  function reset(){ stop(); step = 0; render(0); }

  c.addEventListener('click', e=>{
    const act = e.target.dataset.act;
    if(act === 'play') play();
    else if(act === 'next'){ stop(); next(); }
    else if(act === 'prev'){ stop(); prev(); }
    else if(act === 'reset') reset();
  });

  render(0);
};
