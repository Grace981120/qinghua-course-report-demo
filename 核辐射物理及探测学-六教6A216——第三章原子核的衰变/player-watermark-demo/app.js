(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const player = $('player');
  const screen = $('screen');
  const picture = $('picture');
  const layer = $('watermark-layer');
  const video = $('video');
  const alert = $('video-alert');
  const autoButton = $('auto');
  const enableInput = $('enabled');
  const textInput = $('watermark-text');
  const seek = $('seek');
  const profileButtons = [...document.querySelectorAll('button[data-profile]')];
  const densityButtons = [...document.querySelectorAll('button[data-density]')];
  const tuningFields = [...document.querySelectorAll('input[data-tuning]')].map((input) => ({
    input, key: input.dataset.tuning, output: input.parentElement.querySelector('output'),
    effective: input.parentElement.querySelector('.tuning-effective'),
  }));
  const resetTuning = $('reset-tuning');
  const tuning = $('tuning');
  const tuningHome = tuning.parentElement;
  const tuningSibling = tuning.nextElementSibling;
  const tuningDock = $('tuning-dock');
  const fontFamily = '"PingFang SC", "Microsoft YaHei", sans-serif';
  const measure = document.createElement('canvas').getContext('2d');
  const clamp = (min, value, max) => Math.min(max, Math.max(min, value));
  // Render @pansy/watermark at 2×, then scale the strip back to CSS pixels.
  const bitmapScale = 2;
  const presets = {
    sparse: { pitchX: .65, pitchY: .43, compactX: .84, compactY: .58 },
    medium: { pitchX: .43, pitchY: .36, compactX: .72, compactY: .445 },
    dense: { pitchX: .275, pitchY: .235, compactX: .46, compactY: .36 },
  };
  const devices = {
    touch: window.matchMedia('(pointer: coarse)'),
    noHover: window.matchMedia('(hover: none)'),
    narrow: window.matchMedia('(max-width: 800px)'),
    landscape: window.matchMedia('(orientation: landscape)'),
  };
  let following = true;
  let density = 'medium';
  let overrides = {};
  const strips = [];
  let lastPattern;
  let layoutFrame = 0;
  let customUrl;
  let aspect = 16 / 9;

  function selectProfile(profile) {
    stage.dataset.profile = profile;
    profileButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.profile === profile));
    });
    scheduleLayout();
  }

  function deviceProfile() {
    if (!(devices.touch.matches || navigator.maxTouchPoints > 0 && devices.noHover.matches)) {
      return devices.narrow.matches ? 'compact' : 'desktop';
    }
    return devices.landscape.matches ? 'landscape' : 'portrait';
  }

  function setFollowing(value) {
    following = value;
    autoButton.setAttribute('aria-pressed', String(following));
    if (following) selectProfile(deviceProfile());
  }

  function scheduleLayout() {
    if (!layoutFrame) layoutFrame = requestAnimationFrame(layout);
  }

  function placeTuning() {
    const inline = devices.narrow.matches || devices.touch.matches;
    if (inline && tuning.parentElement !== tuningDock) tuningDock.append(tuning);
    if (!inline && tuning.parentElement !== tuningHome) tuningHome.insertBefore(tuning, tuningSibling);
    tuningDock.hidden = !inline;
  }

  function measureStamp(text, fontSize, { cos, sin }, fontWeight) {
    measure.font = fontWeight + ' ' + fontSize * bitmapScale + 'px ' + fontFamily;
    measure.textAlign = 'center';
    measure.textBaseline = 'middle';
    const m = measure.measureText(text);
    const corners = [-m.actualBoundingBoxLeft, m.actualBoundingBoxRight].flatMap((x) =>
      [-m.actualBoundingBoxAscent, m.actualBoundingBoxDescent].map((y) => [x * cos - y * sin, x * sin + y * cos]));
    const [left, right] = [Math.min(...corners.map((point) => point[0])), Math.max(...corners.map((point) => point[0]))];
    const [top, bottom] = [Math.min(...corners.map((point) => point[1])), Math.max(...corners.map((point) => point[1]))];
    return {
      text, fontSize, advance: Math.ceil(m.width) + 2,
      width: Math.ceil((right - left) / bitmapScale) + 6,
      height: Math.ceil((bottom - top) / bitmapScale) + 6,
      centerX: (left + right) / 2, centerY: (top + bottom) / 2,
    };
  }

  function tuningValues(w, h) {
    // Shallow diagonals leave breathing room in short phone and small player views.
    return {
      fontSize: clamp(10, Math.round(w / 65 + 5), 18), opacity: 32,
      rotate: -clamp(9, Math.round((Math.min(w, h * 16 / 9) - 240) / 14 + 9), 18),
      fontWeight: 500, spacingX: 100, spacingY: 100,
      ...overrides,
    };
  }

  function compactness(w, h, fullscreen) {
    if (fullscreen) return 0;
    // Use the displayed picture, including when a tall or wide video is letterboxed.
    const pictureSize = Math.min(w, h * 16 / 9);
    return clamp(0, (760 - pictureSize) / (760 - 500), 1);
  }

  function watermarkLayout(text, w, h, values, compact) {
    const { fontSize, rotate, fontWeight, opacity, spacingX, spacingY } = values;
    const angle = rotate * Math.PI / 180;
    const rotation = { rotate, cos: Math.cos(angle), sin: Math.sin(angle) };
    const stamp = measureStamp(text, fontSize, rotation, fontWeight);
    const preset = presets[density];
    const minX = stamp.width + 9;
    const minY = stamp.height + 6;
    const recommend = (length, fraction, minimum, percent) => {
      const nominal = Math.max(minimum, Math.round(length * fraction));
      return Math.max(minimum, Math.round(nominal * percent / 100));
    };
    const pitchX = preset.pitchX + (preset.compactX - preset.pitchX) * compact;
    const pitchY = preset.pitchY + (preset.compactY - preset.pitchY) * compact;
    const tileWidth = recommend(w, pitchX, minX, spacingX);
    const rowStep = recommend(h, pitchY, minY, spacingY);

    // Keep (row 0, column 0) at the precise picture center. Ink never overlaps its neighbors,
    // but the picture clips the outer tiles. Skip tiny slivers along the left and right edges.
    const halfInkWidth = (stamp.width - 6) / 2;
    const reachX = w / 2 + Math.max(0, halfInkWidth - Math.max(5, halfInkWidth * .3));
    const sideRows = Math.floor(h / 2 / rowStep);
    const strips = [];
    let count = 0;
    for (let row = -sideRows; row <= sideRows; row += 1) {
      const offset = row % 2 !== 0 && tileWidth / 2 <= reachX ? tileWidth / 2 : 0;
      const first = Math.ceil((-reachX - offset) / tileWidth);
      const last = Math.floor((reachX - offset) / tileWidth);
      const columns = last - first + 1;
      strips.push({
        width: columns * tileWidth,
        top: h / 2 + row * rowStep - stamp.height / 2,
        left: w / 2 + first * tileWidth + offset - tileWidth / 2,
      });
      count += columns;
    }
    return {
      stamp, strips, tileWidth, rowStep, count, rotation, fontWeight, opacity,
      hasHorizontalPair: strips.some(({ width }) => width > tileWidth),
    };
  }

  function renderStrips(pattern) {
    const rows = pattern.strips;
    while (strips.length > rows.length) {
      const old = strips.pop();
      old.watermark.destroy();
      old.row.remove();
    }
    const { stamp, tileWidth } = pattern;
    const { rotate, cos, sin } = pattern.rotation;
    const drawWidth = tileWidth * bitmapScale;
    const drawHeight = stamp.height * bitmapScale;
    const options = {
      text: stamp.text, rotate, fontSize: stamp.fontSize * bitmapScale, fontFamily,
      width: stamp.advance, height: stamp.fontSize * bitmapScale,
      gapX: drawWidth - stamp.advance,
      gapY: drawHeight - stamp.fontSize * bitmapScale,
      offsetLeft: drawWidth / 2 - stamp.centerX - cos * stamp.advance / 2,
      offsetTop: drawHeight / 2 - stamp.centerY - sin * stamp.advance / 2,
      fontWeight: pattern.fontWeight, textBaseline: 'middle', fontColor: '#fff', opacity: pattern.opacity / 100,
    };
    rows.forEach(({ width, left, top }, index) => {
      let strip = strips[index];
      if (!strip) {
        const row = document.createElement('div');
        row.className = 'watermark-row';
        const mount = document.createElement('div');
        row.append(mount);
        layer.append(row);
        strip = { row, mount };
        strips.push(strip);
      }
      Object.assign(strip.row.style, { width: width + 'px', height: stamp.height + 'px', top: top + 'px', left: left + 'px' });
      const containerStyle = {
        position: 'absolute', left: 0, top: 0,
        width: width * bitmapScale + 'px', height: drawHeight + 'px',
        transform: 'scale(' + 1 / bitmapScale + ')', transformOrigin: 'top left',
      };
      if (strip.watermark) strip.watermark.update({ ...options, containerStyle });
      else strip.watermark = new window.PansyWatermark.Watermark({
        ...options, containerStyle, container: strip.mount, mode: 'repeat', monitor: false, zIndex: 1,
      });
    });
  }

  function formatTuning(key, value) {
    if (key === 'fontSize') return value + ' px';
    if (key === 'rotate') return String(value).replace('-', '−') + '°';
    if (key === 'opacity' || key.startsWith('spacing')) return value + '%';
    return String(value);
  }

  function updateTuning(values, pattern) {
    for (const { input, key, output, effective } of tuningFields) {
      const value = values[key];
      if (input.valueAsNumber !== value) input.value = value;
      const label = formatTuning(key, value);
      if (output.value !== label) output.value = label;
      input.setAttribute('aria-valuetext', label);
      if (!effective) continue;
      let note = '';
      if (key === 'spacingX') note = pattern?.hasHorizontalPair ? '实际 ' + pattern.tileWidth + ' px' : '实际 —';
      if (key === 'spacingY') note = pattern?.strips.length > 1 ? '实际 ' + pattern.rowStep + ' px' : '实际 —';
      if (effective.textContent !== note) effective.textContent = note;
    }
    resetTuning.disabled = !Object.keys(overrides).length;
  }

  function drawWatermark(w, h) {
    const input = textInput.value.trim();
    const active = enableInput.checked && Boolean(input);
    const values = tuningValues(w, h);
    const compact = compactness(w, h, isPlayerFullscreen());
    layer.hidden = !active;
    player.classList.toggle('has-visible-watermark', active && values.opacity > 0);
    if (!active) {
      updateTuning(values);
      $('mark-count').value = '—';
      return;
    }
    const key = JSON.stringify([input, density, w, h, values, compact]);
    if (key !== lastPattern?.key) {
      const pattern = watermarkLayout(input, w, h, values, compact);
      renderStrips(pattern);
      lastPattern = { key, pattern };
    }
    const { pattern } = lastPattern;
    updateTuning(values, pattern);
    $('mark-count').value = pattern.count + ' 处';
  }

  function layout() {
    layoutFrame = 0;
    const { width, height } = screen.getBoundingClientRect();
    if (!width || !height) return;
    // Match object-fit: contain so the overlay ends exactly at the image, excluding letterboxing.
    const w = Math.min(width, height * aspect);
    const h = w / aspect;
    picture.style.width = w + 'px';
    picture.style.height = h + 'px';
    const roundedW = Math.round(w);
    const roundedH = Math.round(h);
    $('size').textContent = roundedW + ' × ' + roundedH + ' px';
    drawWatermark(w, h);
  }

  const icon = (button, name) => button.querySelector('use').setAttribute('href', '#i-' + name);
  const seconds = (time) => {
    const n = Number.isFinite(time) ? Math.max(0, Math.floor(time)) : 0;
    return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
  };
  const message = (text) => {
    alert.textContent = text;
    alert.hidden = !text;
  };

  function renderPlayback() {
    const playing = !video.paused && !video.ended;
    const label = playing ? '暂停视频' : '播放视频';
    player.dataset.playing = String(playing);
    for (const button of [$('play'), $('hit')]) {
      icon(button, playing ? 'pause' : 'play');
      button.setAttribute('aria-label', label);
    }
    $('play').title = label;
    renderProgress();
  }

  function renderProgress() {
    const { currentTime, duration } = video;
    const known = Number.isFinite(duration) && duration > 0;
    seek.disabled = !known;
    seek.value = known ? Math.round(currentTime / duration * 1000) : 0;
    seek.setAttribute('aria-valuetext', seconds(currentTime) + ' / ' + seconds(duration));
    $('time').textContent = seconds(currentTime) + ' / ' + seconds(duration);
  }

  function renderSound() {
    const sound = $('mute');
    const silent = video.muted || video.volume === 0;
    const label = silent ? '取消静音' : '静音';
    icon(sound, silent ? 'mute' : 'volume');
    sound.setAttribute('aria-label', label);
    sound.title = label;
  }

  async function togglePlayback() {
    if (!video.paused && !video.ended) return video.pause();
    try {
      message('');
      await video.play();
    } catch (error) {
      if (error.name !== 'AbortError') message('无法播放。请选择浏览器支持的视频，例如 H.264 编码的 MP4。');
    }
  }

  function nativeFullscreen() {
    return document.fullscreenElement || document.webkitFullscreenElement;
  }

  function isPlayerFullscreen() {
    return nativeFullscreen() === player || player.classList.contains('is-expanded');
  }

  function renderFullscreen() {
    const expanded = isPlayerFullscreen();
    const button = $('fullscreen');
    const label = expanded ? '退出全屏' : '进入全屏';
    icon(button, expanded ? 'min' : 'max');
    button.setAttribute('aria-label', label);
    button.title = label;
    scheduleLayout();
  }

  function setExpanded(value) {
    player.classList.toggle('is-expanded', value);
    document.body.classList.toggle('expanded', value);
    renderFullscreen();
  }

  async function toggleFullscreen() {
    if (player.classList.contains('is-expanded')) return setExpanded(false);
    if (nativeFullscreen() === player) {
      try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      catch { message('无法退出全屏，请按 Esc 或使用浏览器的返回操作。'); }
      return;
    }
    try {
      if (player.requestFullscreen && document.fullscreenEnabled) await player.requestFullscreen();
      else if (player.webkitRequestFullscreen && document.webkitFullscreenEnabled) await player.webkitRequestFullscreen();
      else setExpanded(true);
    } catch { setExpanded(true); }
  }

  function setSource(file) {
    const oldUrl = customUrl;
    customUrl = file ? URL.createObjectURL(file) : undefined;
    video.pause();
    aspect = 16 / 9;
    message('');
    if (file) video.removeAttribute('poster');
    else video.poster = 'media/flower.jpg';
    video.src = customUrl || 'media/flower.mp4';
    video.load();
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    $('restore').hidden = !file;
    $('source-name').textContent = file ? file.name : '花间微距';
    $('source-type').textContent = file ? '本地视频' : '内置样片 · MP4';
    scheduleLayout();
  }

  profileButtons.forEach((button) => button.addEventListener('click', () => {
    setFollowing(false);
    selectProfile(button.dataset.profile);
  }));
  densityButtons.forEach((button) => button.addEventListener('click', () => {
    density = button.dataset.density;
    densityButtons.forEach((choice) => choice.setAttribute('aria-pressed', String(choice.dataset.density === density)));
    scheduleLayout();
  }));
  autoButton.addEventListener('click', () => setFollowing(!following));
  const followDevice = () => { if (following) selectProfile(deviceProfile()); };
  const updateViewport = () => { placeTuning(); followDevice(); };
  for (const query of Object.values(devices)) {
    if (query.addEventListener) query.addEventListener('change', updateViewport);
    else query.addListener(updateViewport);
  }
  window.screen.orientation?.addEventListener?.('change', followDevice);
  window.addEventListener('orientationchange', followDevice);
  window.addEventListener('resize', () => { followDevice(); scheduleLayout(); });
  if ('ResizeObserver' in window) new ResizeObserver(scheduleLayout).observe(screen);
  enableInput.addEventListener('change', scheduleLayout);
  textInput.addEventListener('input', scheduleLayout);
  tuningFields.forEach(({ input, key, output }) => input.addEventListener('input', () => {
    overrides[key] = input.valueAsNumber;
    output.value = formatTuning(key, overrides[key]);
    scheduleLayout();
  }));
  resetTuning.addEventListener('click', () => {
    overrides = {};
    scheduleLayout();
  });

  for (const id of ['play', 'hit']) $(id).addEventListener('click', togglePlayback);
  $('mute').addEventListener('click', () => { video.muted = !video.muted; });
  $('fullscreen').addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', renderFullscreen);
  document.addEventListener('webkitfullscreenchange', renderFullscreen);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && player.classList.contains('is-expanded')) setExpanded(false);
  });
  seek.addEventListener('input', () => {
    if (!seek.disabled) video.currentTime = Number(seek.value) / 1000 * video.duration;
  });
  for (const type of ['play', 'pause', 'ended']) video.addEventListener(type, renderPlayback);
  for (const type of ['timeupdate', 'durationchange', 'emptied']) video.addEventListener(type, renderProgress);
  for (const type of ['loadedmetadata', 'resize']) video.addEventListener(type, () => {
    if (video.videoWidth && video.videoHeight) {
      aspect = video.videoWidth / video.videoHeight;
      scheduleLayout();
    }
  });
  video.addEventListener('volumechange', renderSound);
  video.addEventListener('error', () => message('视频加载失败。请尝试选择一个 MP4 或 WebM 文件。'));
  $('choose-file').addEventListener('click', () => $('file').click());
  $('restore').addEventListener('click', () => setSource());
  $('file').addEventListener('change', (event) => {
    if (event.target.files[0]) setSource(event.target.files[0]);
    event.target.value = '';
  });

  if (video.videoWidth && video.videoHeight) aspect = video.videoWidth / video.videoHeight;
  placeTuning();
  setFollowing(true);
  renderSound();
  renderPlayback();
})();
