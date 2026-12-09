// Techsplained in-page uploader for YouTube Studio.
// Run this whole file once on studio.youtube.com (upload dialog open: .../videos/upload?d=ud),
// then call the steps one by one from the browser's JavaScript tool:
//   __ts.startFetch(['videos/d04-s1.mp4'], 'd04-s1.mp4') -> 'started'; poll __ts.fetchProgress() until status 'fetched'
//                                                         (paths on the media branch; a split long video lists its parts in order)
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
  // raw.githubusercontent.com is throttled to ~0.1 MB/s from Sri Lanka; the GitHub contents API
  // (Accept: application/vnd.github.raw, files up to 100 MB, 60 requests/hour without sign-in)
  // runs ~6x faster, so it goes first and raw is only the fallback.
  const REPO = 'anjana9969/techsplained', BRANCH = 'media';
  const sources = path => [
    { url: `https://api.github.com/repos/${REPO}/contents/${path}?ref=${BRANCH}`, headers: { Accept: 'application/vnd.github.raw' } },
    { url: `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${path}`, headers: {} },
  ];
  async function pull(path) {
    let lastErr;
    for (const s of sources(path)) {
      try {
        const r = await fetch(s.url, { cache: 'no-store', headers: s.headers });
        if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + s.url);
        ts.src = s.url; ts.total = (ts.total || 0) + Number(r.headers.get('content-length') || 0);
        const rd = r.body.getReader(), chunks = [];
        for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); ts.got += value.length; }
        return new Blob(chunks);
      } catch (e) { lastErr = e; }
    }
    throw lastErr;
  }
  // paths: repo paths on the media branch, e.g. ['videos/d04-s1.mp4'] or the parts of a split long video in order
  ts.startFetch = (paths, name) => {
    ts.status = 'fetching'; ts.err = null; ts.file = null; ts.got = 0; ts.total = 0; ts.t0 = Date.now();
    ts.fetchP = (async () => {
      const parts = [];
      for (const p of paths) parts.push(await pull(p.replace(/^https?:\/\/[^/]+\/[^/]+\/[^/]+\/[^/]+\//, '')));
      ts.file = new File(parts, name, { type: 'video/mp4' });
      ts.status = 'fetched';
      return ts.file.size;
    })().catch(e => { ts.err = String(e); ts.status = 'error'; });
    return 'started';
  };
  ts.fetchProgress = () => ({ status: ts.status, err: ts.err, gotMB: +(ts.got / 1e6).toFixed(1), totalMB: +((ts.total || 0) / 1e6).toFixed(1), secs: ts.t0 ? Math.round((Date.now() - ts.t0) / 1000) : 0, src: ts.src });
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
      if (visible($('tp-yt-paper-radio-button[name="PUBLIC"]', dlg()))) return 'visibility page';
      const nx = $('#next-button', dlg());
      if (!nx) throw new Error('no Next button');
      click(nx); await sleep(1500);
    }
    return visible($('tp-yt-paper-radio-button[name="PUBLIC"]', dlg())) ? 'visibility page' : 'not sure: ' + ts.report().page;
  };
  // date 'YYYY-MM-DD', time 'HH:MM' (24h), Sri Lanka time as shown by Studio
  ts.schedule = async (date, time) => {
    if (!visible($('#datepicker-trigger', dlg()))) {
      const exp = $('#second-container-expand-button', dlg()) || $$('ytcp-icon-button, button', dlg()).find(b => /schedule/i.test(b.getAttribute('aria-label') || ''));
      if (exp) { click(exp); await sleep(1200); }
    }
    await waitFor(() => visible($('#datepicker-trigger', dlg())));
    const d = new Date(date + 'T12:00:00');
    const dateText = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); // e.g. Dec 13, 2026
    // Pick the day in the calendar (typing into the date box is not enough). Picking a day resets the
    // time to 12:00 AM, so the time is set after it.
    await ts.pickDay(date);
    const [hh, mm] = time.split(':').map(Number);
    const h12 = ((hh + 11) % 12) + 1, ap = hh < 12 ? 'AM' : 'PM';
    const timeText = `${h12}:${String(mm).padStart(2, '0')} ${ap}`;
    const timeIn = await waitFor(() => $('#time-of-day-container input', dlg()) || $('ytcp-form-input-container#time-of-day-container input', dlg()));
    setInput(timeIn, timeText); key(timeIn, 'Enter'); await sleep(600);
    timeIn.dispatchEvent(new Event('blur', { bubbles: true })); timeIn.blur(); timeIn.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await sleep(600);
    const norm = s => (s || '').replace(/\s+/g, ' ').trim(); // Studio writes the time with a narrow no-break space
    const shown = norm(($('#datepicker-trigger', dlg()) || {}).innerText) + ' ' + norm(timeIn.value);
    return { ok: shown === dateText + ' ' + timeText, want: dateText + ' ' + timeText, shown };
  };
  ts.pickDay = async date => {
    const d = new Date(date + 'T12:00:00');
    const head = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase(); // e.g. DEC 2026
    if (!visible($('ytcp-scrollable-calendar'))) { click(await waitFor(() => $('#datepicker-trigger', dlg()))); await sleep(900); }
    const month = $$('ytcp-scrollable-calendar .calendar-month').find(m => ((m.querySelector('[class*="header"], [class*="title"], [class*="label"]') || {}).innerText || '').trim().toUpperCase() === head);
    const dayEl = month && $$('.calendar-day', month).find(x => x.innerText.trim() === String(d.getDate()) && !/disabled/.test(x.className));
    if (!dayEl) throw new Error('day not found in calendar: ' + head + ' ' + d.getDate());
    click(dayEl); await sleep(800);
    return ($('#datepicker-trigger', dlg()) || {}).innerText;
  };
  // One whole upload, run in the background because it takes minutes: start it, then poll __ts.run.
  // item: {path(s), name, title, description, tags, date, time} or {..., when: 'now'} to publish at once.
  // It stops before pressing Schedule/Publish if the date or time did not stick, and says so.
  ts.uploadOne = item => {
    const run = (ts.run = { id: item.name, step: 'start', t0: Date.now(), result: null, err: null });
    const step = s => { run.step = s; run.secs = Math.round((Date.now() - run.t0) / 1000); };
    run.p = (async () => {
      step('open dialog'); await ts.openUpload();
      step('fetch'); ts.startFetch(item.paths || [item.path], item.name); await ts.fetchP;
      if (ts.status !== 'fetched') throw new Error('fetch failed: ' + ts.err);
      step('inject'); ts.inject();
      step('details'); const det = await ts.fillDetails(item);
      if (!det.title || det.title.replace(/\s+/g, ' ') !== item.title.replace(/\s+/g, ' ')) throw new Error('title did not stick: ' + det.title);
      step('visibility'); await ts.toVisibility();
      if (item.when === 'now') { await ts.publishNow(); run.schedule = 'public now'; }
      else { const s = await ts.schedule(item.date, item.time); run.schedule = s; if (!s.ok) throw new Error('schedule did not stick: ' + JSON.stringify(s)); }
      step('uploading'); await ts.waitUploaded();
      step('finish'); run.result = await ts.finish();
      step('done');
    })().catch(e => { run.err = String(e); step('stopped'); });
    return 'started ' + item.name;
  };
  // Opens a fresh upload dialog without reloading the page (a reload would drop a fetched file).
  ts.openUpload = async () => {
    if ($('ytcp-uploads-file-picker input[type=file]') && visible($('ytcp-uploads-file-picker'))) return 'already open';
    const ch = (location.pathname.match(/\/channel\/([\w-]+)/) || [])[1];
    history.pushState({}, '', `/channel/${ch}/videos/upload?d=ud`);
    window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
    await waitFor(() => $('ytcp-uploads-file-picker input[type=file]') && visible($('ytcp-uploads-file-picker')), 20000);
    return 'open';
  };
  ts.publishNow = async () => {
    const pub = $('tp-yt-paper-radio-button[name="PUBLIC"]', dlg());
    click(pub); await sleep(600); return 'public';
  };
  // The video's id, read from the upload dialog's "Video link" or from a thumbnail (i.ytimg.com/vi/<id>/...).
  const idIn = root => {
    if (!root) return null;
    for (const a of $$('a[href]', root)) { const m = a.href.match(/(?:youtu\.be\/|\/shorts\/|[?&]v=)([\w-]{11})/); if (m) return m[1]; }
    for (const i of $$('img[src*="/vi/"]', root)) { const m = i.src.match(/\/vi\/([\w-]{11})\//); if (m) return m[1]; }
    const m = (root.innerText || '').match(/(?:youtu\.be\/|\/shorts\/)([\w-]{11})/); return m ? m[1] : null;
  };
  ts.videoId = () => idIn($('ytcp-uploads-dialog'));
  // Waits until Studio says the upload is complete (Schedule/Publish works before that too, but the
  // upload then keeps running in this tab and would die if the tab navigated away).
  ts.waitUploaded = async (ms = 600000) => {
    await waitFor(() => !/Uploading/i.test(($('ytcp-video-upload-progress', dlg()) || {}).innerText || 'Uploading'), ms, 1000);
    return ($('ytcp-video-upload-progress', dlg()) || {}).innerText;
  };
  ts.finish = async () => {
    const before = ts.videoId();
    const done = $('#done-button', dlg());
    if (!done) throw new Error('no Done/Schedule button');
    click(done);
    const after = await waitFor(() => $('ytcp-uploads-still-processing-dialog') || $('ytcp-video-share-dialog'), 60000, 500).catch(() => null);
    const shown = after ? (after.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 200) : null;
    const id = before || idIn(after);
    await sleep(500);
    const closeBtn = after && $$('ytcp-button, button, #close-button', after).find(b => /close/i.test(b.innerText || b.getAttribute('aria-label') || ''));
    if (closeBtn) click(closeBtn);
    ts.status = 'done';
    return { id, link: id ? 'https://youtube.com/shorts/' + id : null, shown };
  };
  ts.report = () => {
    const d = dlg();
    const txt = el => (el ? (el.innerText || el.value || '').trim().slice(0, 140) : null);
    return {
      status: ts.status, err: ts.err, gotMB: ts.got ? Math.round(ts.got / 1e6) : 0,
      page: visible($('tp-yt-paper-radio-button[name="PUBLIC"]', d)) ? 'Visibility' : visible($('#title-textarea', d)) ? 'Details' : $('ytcp-uploads-file-picker') && visible($('ytcp-uploads-file-picker')) ? 'Select files' : 'other',
      id: ts.videoId(),
      title: txt($('#title-textarea #textbox', d)), descLen: ($('#description-textarea #textbox', d) || { innerText: '' }).innerText.length,
      kidsNo: !!$('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"][checked], tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"][aria-checked="true"]', d),
      progress: txt($('ytcp-video-upload-progress', d) || $('.progress-label', d)),
      schedule: txt($('#datepicker-trigger', d)) + ' | ' + txt($('#time-of-day-container input', d)) + ' | ' + txt($('#timezone-select-button, ytcp-text-dropdown-trigger#timezone-select-button', d)),
      errors: $$('.error-short, ytcp-uploads-dialog .error, [role=alert]', d).map(e => e.innerText.trim()).filter(Boolean).slice(0, 4),
    };
  };
  return 'uploader ready';
})();
