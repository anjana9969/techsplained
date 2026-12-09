// Techsplained in-page uploader for YouTube Studio.
// Run this whole file once on studio.youtube.com (upload dialog open: .../videos/upload?d=ud),
// then call the steps one by one from the browser's JavaScript tool:
//   __ts.startFetch([url1, url2...], 'd04-s1.mp4')   -> 'started'; poll __ts.status until 'fetched'
//   __ts.inject()                                     -> puts the file into Studio's upload input
//   await __ts.fillDetails({title, description, tags}) -> fills the Details page
//   await __ts.toVisibility()                         -> presses Next until the Visibility page
//   await __ts.schedule('2026-12-13', '07:00')        -> picks Schedule + date + time
//   await __ts.publishNow()                           -> alternative: Public now
//   await __ts.finish()                               -> presses Schedule/Publish, returns the video link
//   __ts.report()                                     -> what the dialog shows now (for checking)
(() => {
  const ts = (window.__ts = window.__ts || {});
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const dlg = () => $('ytcp-uploads-dialog') || document;
  const visible = el => !!el && el.offsetParent !== null;
  async function waitFor(fn, ms = 60000, step = 300) {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) { const v = fn(); if (v) return v; await sleep(step); }
    throw new Error('timeout waiting for ' + fn.toString().slice(0, 120));
  }
  function click(el) { if (!el) throw new Error('nothing to click'); el.scrollIntoView({ block: 'center' }); el.click(); return true; }
  function setRich(el, text) {
    el.focus();
    document.execCommand('selectAll', false, null);
    document.execCommand('insertText', false, text);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    return el.innerText.trim().length;
  }
  function setInput(inp, value) {
    const proto = Object.getPrototypeOf(inp);
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    inp.focus(); desc.set.call(inp, value);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function key(el, k) {
    for (const type of ['keydown', 'keypress', 'keyup']) el.dispatchEvent(new KeyboardEvent(type, { key: k, code: k, keyCode: k === 'Enter' ? 13 : 0, which: k === 'Enter' ? 13 : 0, bubbles: true }));
  }

  ts.status = ts.status || 'idle';
  ts.startFetch = (urls, name) => {
    ts.status = 'fetching'; ts.err = null; ts.file = null; ts.got = 0;
    ts.fetchP = (async () => {
      const parts = [];
      for (const u of urls) {
        const r = await fetch(u, { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + u);
        const b = await r.blob(); ts.got += b.size; parts.push(b);
      }
      ts.file = new File(parts, name, { type: 'video/mp4' });
      ts.status = 'fetched';
      return ts.file.size;
    })().catch(e => { ts.err = String(e); ts.status = 'error'; });
    return 'started';
  };
  ts.inject = () => {
    if (!ts.file) throw new Error('no file fetched yet');
    const input = $('ytcp-uploads-file-picker input[type=file]') || $('input[type=file][name=Filedata]');
    if (!input) throw new Error('upload input not found; open .../videos/upload?d=ud first');
    const dt = new DataTransfer(); dt.items.add(ts.file);
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    ts.status = 'injected';
    return 'injected ' + ts.file.name + ' (' + Math.round(ts.file.size / 1e6) + ' MB)';
  };
  ts.fillDetails = async ({ title, description, tags }) => {
    const titleBox = await waitFor(() => $('#title-textarea #textbox', dlg()) || $('ytcp-social-suggestions-textbox#title-textarea [contenteditable]', dlg()));
    await sleep(800);
    setRich(titleBox, title);
    const descBox = $('#description-textarea #textbox', dlg()) || $('ytcp-social-suggestions-textbox#description-textarea [contenteditable]', dlg());
    if (descBox) setRich(descBox, description);
    const notKids = $('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]', dlg()) || $('[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]', dlg());
    if (notKids) click(notKids);
    const more = $('#toggle-button', dlg());
    if (more && /more/i.test(more.innerText || '')) { click(more); await sleep(1200); }
    const altNo = $('tp-yt-paper-radio-button[name="VIDEO_HAS_ALTERED_CONTENT_NO"]', dlg()) || $('[name="VIDEO_HAS_ALTERED_CONTENT_NO"]', dlg());
    if (altNo) click(altNo);
    if (tags && tags.length) {
      const tagIn = $('#tags-container input', dlg()) || $('ytcp-free-text-chip-bar input', dlg()) || $('input[aria-label*="Tags" i]', dlg());
      if (tagIn) { setInput(tagIn, tags.join(', ') + ','); key(tagIn, 'Enter'); await sleep(400); }
    }
    await sleep(600);
    return ts.report();
  };
  ts.toVisibility = async () => {
    for (let i = 0; i < 4; i++) {
      if ($('#privacy-radios', dlg()) || $('tp-yt-paper-radio-button[name="PUBLIC"]', dlg())) {
        if (visible($('tp-yt-paper-radio-button[name="PUBLIC"]', dlg()))) return 'visibility page';
      }
      const nx = $('#next-button', dlg());
      if (!nx) throw new Error('no Next button');
      click(nx); await sleep(1500);
    }
    return visible($('tp-yt-paper-radio-button[name="PUBLIC"]', dlg())) ? 'visibility page' : 'not sure: ' + ts.report().page;
  };
  // date 'YYYY-MM-DD', time 'HH:MM' (24h), Sri Lanka time as shown by Studio
  ts.schedule = async (date, time) => {
    const exp = $('#second-container-expand-button', dlg()) || $$('ytcp-icon-button, button', dlg()).find(b => /schedule/i.test(b.getAttribute('aria-label') || ''));
    if (exp) { click(exp); await sleep(1200); }
    const trig = await waitFor(() => $('#datepicker-trigger', dlg()));
    click(trig); await sleep(800);
    const d = new Date(date + 'T12:00:00');
    const dateText = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); // e.g. Dec 13, 2026
    const dateIn = await waitFor(() => $('ytcp-date-picker tp-yt-paper-input input') || $('ytcp-date-picker input'));
    setInput(dateIn, dateText); key(dateIn, 'Enter'); await sleep(800);
    const [hh, mm] = time.split(':').map(Number);
    const h12 = ((hh + 11) % 12) + 1, ap = hh < 12 ? 'AM' : 'PM';
    const timeText = `${h12}:${String(mm).padStart(2, '0')} ${ap}`;
    const timeIn = await waitFor(() => $('#time-of-day-container input', dlg()) || $('ytcp-form-input-container#time-of-day-container input', dlg()));
    setInput(timeIn, timeText); key(timeIn, 'Enter'); await sleep(800);
    return { dateText, timeText, shown: ts.report().schedule };
  };
  ts.publishNow = async () => {
    const pub = $('tp-yt-paper-radio-button[name="PUBLIC"]', dlg());
    click(pub); await sleep(600); return 'public';
  };
  ts.finish = async () => {
    const done = $('#done-button', dlg());
    if (!done) throw new Error('no Done/Schedule button');
    click(done);
    const link = await waitFor(() => { const a = $('ytcp-video-share-dialog a[href*="youtu"], ytcp-uploads-still-processing-dialog a[href*="youtu"], a.ytcp-video-info[href*="youtu"]'); return a && a.href; }, 90000, 500).catch(() => null);
    const closeBtn = $('ytcp-video-share-dialog #close-button') || $('ytcp-uploads-still-processing-dialog #close-button') || $('#close-button');
    if (closeBtn && visible(closeBtn)) click(closeBtn);
    ts.status = 'done';
    return { link, id: link ? (link.match(/(?:shorts\/|youtu\.be\/|v=)([\w-]{11})/) || [])[1] : null };
  };
  ts.report = () => {
    const d = dlg();
    const txt = el => (el ? (el.innerText || el.value || '').trim().slice(0, 140) : null);
    return {
      status: ts.status, err: ts.err, gotMB: ts.got ? Math.round(ts.got / 1e6) : 0,
      page: txt($('#step-title, .step-title, ytcp-stepper [aria-selected="true"]', d)),
      title: txt($('#title-textarea #textbox', d)), descLen: ($('#description-textarea #textbox', d) || { innerText: '' }).innerText.length,
      kidsNo: !!$('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"][checked], tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"][aria-checked="true"]', d),
      progress: txt($('ytcp-video-upload-progress', d) || $('.progress-label', d)),
      schedule: txt($('#datepicker-trigger', d)) + ' | ' + txt($('#time-of-day-container input', d)) + ' | ' + txt($('#timezone-select-button, ytcp-text-dropdown-trigger#timezone-select-button', d)),
      errors: $$('.error-short, ytcp-uploads-dialog .error, [role=alert]', d).map(e => e.innerText.trim()).filter(Boolean).slice(0, 4),
    };
  };
  return 'uploader ready';
})();
