export function clock(seconds) {
  const n = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
}

export function parseTracks(document, catalogUrl) {
  if (!Array.isArray(document?.tracks)) throw new Error('올바르지 않은 곡 목록');
  const root = new URL('.', catalogUrl);
  const localAsset = (value, extension) => {
    if (typeof value !== 'string' || !/^(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+$/i.test(value) ||
        value.split('/').some(part => part === '.' || part === '..') || !extension.test(value)) return null;
    const path = new URL(value, root);
    return path.origin === root.origin && path.pathname.startsWith(root.pathname) ? path.href : null;
  };
  const ids = new Set();
  return document.tracks.flatMap(row => {
    if (!row || typeof row !== 'object') return [];
    const file = localAsset(row.file, /\.mp3$/i);
    const cover = localAsset(row.cover, /\.(?:jpg|jpeg|webp|png|avif)$/i);
    const title = typeof row.title === 'string' ? row.title.trim() : '';
    const duration = typeof row.duration === 'number' && Number.isFinite(row.duration) && row.duration > 0 ? row.duration : 0;
    if (!file || !title || ids.has(file)) return [];
    ids.add(file);
    return [{ file, cover, title, duration, date: typeof row.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.date) ? row.date : '',
      description: typeof row.description === 'string' ? row.description.trim() : '',
      message: typeof row.message === 'string' ? row.message.trim() : '',
      lyrics: typeof row.lyrics === 'string' ? row.lyrics.slice(0,6000) : '',
      instrumental: row.instrumental === true,
      lyricsTiming: Array.isArray(row.lyricsTiming) ? row.lyricsTiming.slice(0,300)
        .filter(t => Number.isInteger(t?.line) && t.line >= 0 && Number.isFinite(t.start) && Number.isFinite(t.end) && t.start >= 0 && t.end > t.start) : [],
      album: typeof row.album === 'string' ? row.album.trim() : '',
      trackNumber: Number.isInteger(row.trackNumber) && row.trackNumber >= 1 && row.trackNumber <= 4 ? row.trackNumber : null }];
  });
}

export function groupCatalog(document, catalogUrl) {
  const tracks = parseTracks(document, catalogUrl);
  const groups = new Map();
  for (const track of tracks) {
    if (!track.album) continue;
    if (!groups.has(track.album)) groups.set(track.album, []);
    groups.get(track.album).push(track);
  }
  const metadata = new Map();
  for (const row of Array.isArray(document.albums) ? document.albums : []) {
    const title = typeof row?.title === 'string' ? row.title.trim() : '';
    if (title && !metadata.has(title)) metadata.set(title, row);
  }
  const albums = [...groups].map(([title, items]) => ({
    title, cover: items.find(item => item.cover)?.cover,
    concept: typeof metadata.get(title)?.concept === 'string' ? metadata.get(title).concept.trim() : '',
    tracks: items.slice().sort((a,b) => (a.trackNumber ?? 99) - (b.trackNumber ?? 99)),
  }));
  const singles = tracks.filter(track => !track.album);
  return { albums, singles, tracks: [...albums.flatMap(album => album.tracks), ...singles] };
}

export function shuffledIndexes(count, exclude, random = Math.random) {
  const indexes = Array.from({length: count}, (_, i) => i).filter(i => i !== exclude);
  for (let i = indexes.length - 1; i > 0; --i) {
    const j = Math.floor(random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }
  return indexes;
}

function mount(root) {
  const pick = key => root.querySelector(`[data-${key}]`);
  const audio = root.querySelector('audio');
  const play = pick('play'), prev = pick('prev'), next = pick('next');
  const seek = pick('seek'), volume = pick('volume'), mute = pick('mute');
  const repeat = pick('repeat'), shuffle = pick('shuffle'), list = pick('tracks');
  const feedback = pick('playback-status');
  const dock = pick('dock'), deck = pick('deck'), openPlayer = pick('open-player');
  const dialog = pick('player-dialog'), slot = pick('player-slot');
  const queueHeading = root.querySelector('#tracks-heading');
  const narrow = matchMedia('(max-width: 719px)');
  const menu = root.querySelector('.mobile-menu');
  const openMenu = menu.querySelector('summary');
  const rows = [];
  const lyricsToggle = pick('lyrics-toggle'), lyricPanel = pick('lyrics-panel'), lyricsCopy = pick('lyrics-copy');
  let lyricLines = [], timing = [], highlight = -1;
  function lyricsOpen(next, returnFocus = false) {
    const open = next && !lyricsToggle.hidden;
    lyricPanel.hidden = !open;
    lyricsToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      syncLyricTime();
      lyricsCopy.focus({preventScroll:true});
    } else if (returnFocus) lyricsToggle.focus({preventScroll:true});
  }
  function syncLyricTime() {
    if (lyricPanel.hidden || !timing.length) return;
    const now = audio.currentTime;
    const line = timing.find(t => t.start <= now && now < t.end)?.line ?? -1;
    if (line === highlight) return;
    lyricLines[highlight]?.removeAttribute('data-active-lyric');
    highlight = line;
    lyricLines[highlight]?.setAttribute('data-active-lyric', '');
  }
  function setLyrics(item) {
    const wasOpen = !lyricPanel.hidden;
    lyricsToggle.hidden = !item.lyrics.trim() || item.instrumental;
    pick('instrumental-label').hidden = !item.instrumental;
    lyricsCopy.replaceChildren();
    lyricLines = [];
    highlight = -1;
    if (!lyricsToggle.hidden) for (const line of item.lyrics.split('\n')) {
      const row = document.createElement('span');
      if (line.startsWith('[') && line.endsWith(']')) row.classList.add('lyrics-section');
      row.textContent = line || '\u00a0';
      lyricsCopy.append(row);
      lyricLines.push(row);
    }
    timing = item.lyricsTiming.filter(t => t.line < lyricLines.length);
    lyricsCopy.scrollTop = 0;
    if (wasOpen) lyricsOpen(true);
    else lyricsOpen(false);
  }
  lyricsToggle.addEventListener('click', () => lyricsOpen(lyricPanel.hidden));
  pick('lyrics-close').addEventListener('click', () => lyricsOpen(false,true));
  audio.addEventListener('timeupdate',syncLyricTime);
  let tracks = [], selected = -1, repeatMode = 'off', shuffled = false, queue = [], history = [], forwardHistory = [];
  let playbackRequest = 0, seeking = false, keyboardSeek = false;
  const media = 'mediaSession' in navigator ? navigator.mediaSession : null;
  try {
    const saved = localStorage.getItem('dustfactory-music-volume');
    if (saved !== null && saved.trim() && Number.isFinite(Number(saved))) volume.value = String(Math.min(1, Math.max(0, Number(saved))));
  } catch {}
  const wantedVolume = Number(volume.value);
  // Some iOS browsers deliberately expose only hardware volume control.
  let adjustableVolume = false;
  const probeVolume = wantedVolume === 0.5 ? 0.45 : 0.5;
  try {
    audio.volume = probeVolume;
    adjustableVolume = Math.abs(audio.volume - probeVolume) < 0.01;
    audio.volume = wantedVolume;
  } catch { adjustableVolume = false; }
  if (!adjustableVolume) volume.title = '이 기기에서는 물리 볼륨 버튼으로 조절해 주세요.';

  openPlayer.addEventListener('click', () => {
    if (!narrow.matches || dialog.open) return;
    menu.open = false;
    slot.append(deck);
    dock.hidden = true;
    dialog.showModal();
  });
  pick('close-player').addEventListener('click', () => dialog.close());
  pick('show-queue').addEventListener('click', () => dialog.close('queue'));
  dialog.addEventListener('close', () => {
    if (narrow.matches) lyricsOpen(false);
    dock.append(deck);
    dock.hidden = false;
    if (dialog.returnValue === 'queue' || !narrow.matches) queueHeading.focus();
    else openPlayer.focus({ preventScroll: true });
    dialog.returnValue = '';
  });
  narrow.addEventListener('change', () => {
    if (!narrow.matches && dialog.open) dialog.close();
    if (!narrow.matches) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    openMenu.focus();
  });
  root.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  function setArtwork(img, fallback, url) {
    img.onload = img.onerror = null;
    img.hidden = true;
    fallback.hidden = false;
    if (!url) { img.removeAttribute('src'); return; }
    img.onload = () => { img.hidden = false; fallback.hidden = true; };
    img.onerror = () => { img.hidden = true; fallback.hidden = false; };
    img.src = url;
    if (img.complete && img.naturalWidth) img.onload();
  }

  function syncPlayback() {
    const playing = selected >= 0 && !audio.paused && !audio.ended;
    play.dataset.playing = String(playing);
    play.title = playing ? '일시정지' : '재생';
    play.setAttribute('aria-label', play.title);
    if (media) {
      try { media.playbackState = selected < 0 ? 'none' : playing ? 'playing' : 'paused'; } catch {}
    }
  }

  function syncProgress() {
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : tracks[selected]?.duration || 0;
    const seekable = audio.readyState >= HTMLMediaElement.HAVE_METADATA && Number.isFinite(audio.duration) && audio.duration > 0;
    seek.disabled = !seekable;
    seek.max = String(duration);
    if (!seeking && !keyboardSeek) seek.value = String(Math.min(duration, audio.currentTime || 0));
    const elapsed = Number(seek.value);
    const played = duration > 0 ? `${elapsed / duration * 100}%` : '0%';
    seek.style.setProperty('--position', played);
    dock.style.setProperty('--played', played);
    pick('elapsed').textContent = clock(elapsed);
    pick('duration').textContent = clock(duration);
    seek.setAttribute('aria-valuetext', `${clock(elapsed)} / ${clock(duration)}`);
  }

  async function requestPlay() {
    const request = ++playbackRequest;
    feedback.textContent = '';
    try { await audio.play(); }
    catch (error) {
      if (request === playbackRequest && error?.name !== 'AbortError') feedback.textContent =
        error?.name === 'NotAllowedError' ? '재생 버튼을 다시 눌러 주세요.' : '이 곡을 재생할 수 없어요. 파일을 확인해 주세요.';
    }
    if (request === playbackRequest) syncPlayback();
  }

  function select(i, autoplay = false) {
    if (!tracks[i]) return;
    const item = tracks[i];
    if (selected !== i) {
      playbackRequest++;
      audio.pause();
      seeking = false;
      keyboardSeek = false;
      selected = i;
      feedback.textContent = '';
      rows.forEach((button, index) => {
        if (i === index) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
      if (autoplay && rows[i]?.closest('.album')) rows[i].closest('.album').open = true;
      pick('current-title').textContent = item.title;
      const description = pick('current-desc');
      description.textContent = item.message || item.description;
      description.hidden = !description.textContent;
      setLyrics(item);
      for (const art of root.querySelectorAll('[data-artwork]')) {
        setArtwork(art.querySelector('img'), art.querySelector('.art-placeholder'), item.cover);
      }
      audio.src = item.file;
      audio.preload = 'metadata';
      audio.load();
      syncProgress();
      if (media && typeof MediaMetadata === 'function') {
        try { media.metadata = new MediaMetadata({ title: item.title, artist: 'Doyou', artwork: item.cover ? [{ src: item.cover }] : [] }); } catch {}
      }
    }
    syncPlayback();
    if (autoplay) requestPlay();
  }

  function userSelect(i) {
    if (selected === i && !audio.paused) {
      playbackRequest++;
      audio.pause();
      return;
    }
    if (shuffled && i !== selected) {
      history = [];
      forwardHistory = [];
      queue = shuffledIndexes(tracks.length, i);
    }
    select(i, true);
  }

  function goNext(automatic = false) {
    if (selected < 0) return;
    const autoplay = automatic || !audio.paused;
    if (automatic && repeatMode === 'one') {
      audio.currentTime = 0;
      requestPlay();
      return;
    }
    if (shuffled) {
      if (!forwardHistory.length && !queue.length && (repeatMode === 'all' || !automatic)) queue = shuffledIndexes(tracks.length, selected);
      const target = forwardHistory.pop() ?? queue.pop();
      if (target !== undefined) { history.push(selected); select(target, autoplay); return; }
      if (repeatMode === 'all') { audio.currentTime = 0; if (autoplay) requestPlay(); }
      return;
    }
    if (selected + 1 < tracks.length) select(selected + 1, autoplay);
    else if (repeatMode === 'all' || !automatic) {
      if (selected === 0) { audio.currentTime = 0; if (autoplay) requestPlay(); }
      else select(0, autoplay);
    }
  }

  function goPrev() {
    if (selected < 0) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; syncProgress(); return; }
    const autoplay = !audio.paused;
    if (shuffled) {
      const target = history.pop();
      if (target !== undefined) { forwardHistory.push(selected); select(target, autoplay); }
      else audio.currentTime = 0;
    } else select((selected + tracks.length - 1) % tracks.length, autoplay);
    syncProgress();
  }

  play.addEventListener('click', () => userSelect(selected));
  prev.addEventListener('click', goPrev);
  next.addEventListener('click', () => goNext());
  audio.addEventListener('ended', () => { goNext(true); syncPlayback(); });
  for (const event of ['play', 'pause', 'playing', 'emptied']) audio.addEventListener(event, syncPlayback);
  for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'emptied']) audio.addEventListener(event, syncProgress);
  audio.addEventListener('playing', () => {
    if (!audio.error) feedback.textContent = '';
  });
  audio.addEventListener('error', () => {
    if (selected >= 0 && audio.error) feedback.textContent = '이 곡의 오디오 파일을 불러오지 못했어요.';
    syncPlayback();
  });
  seek.addEventListener('pointerdown', () => { seeking = true; });
  for (const event of ['pointerup','pointercancel','blur']) seek.addEventListener(event, () => { seeking = false; keyboardSeek = false; syncProgress(); });
  seek.addEventListener('keydown', () => { keyboardSeek = true; });
  seek.addEventListener('keyup', () => { keyboardSeek = false; syncProgress(); });
  seek.addEventListener('input', () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(Number(seek.value), audio.duration);
    syncProgress();
  });
  volume.addEventListener('input', () => {
    audio.volume = Number(volume.value);
    if (audio.muted) audio.muted = false;
    try { localStorage.setItem('dustfactory-music-volume', volume.value); } catch {}
  });
  mute.addEventListener('click', () => {
    if (audio.volume === 0 && !audio.muted && adjustableVolume) {
      audio.volume = 0.8; volume.value = '0.8';
      try { localStorage.setItem('dustfactory-music-volume', volume.value); } catch {}
    } else audio.muted = !audio.muted;
  });
  function syncVolume() {
    volume.value = String(audio.volume);
    volume.style.setProperty('--position', `${audio.volume * 100}%`);
    const silent = audio.muted || audio.volume === 0;
    mute.setAttribute('aria-pressed', String(silent));
    mute.setAttribute('aria-label', silent ? '음소거 해제' : '음소거');
    mute.title = mute.getAttribute('aria-label');
  }
  audio.addEventListener('volumechange', syncVolume);
  syncVolume();
  repeat.addEventListener('click', () => {
    repeatMode = ({ off:'all', all:'one', one:'off' })[repeatMode];
    repeat.dataset.mode = repeatMode;
    repeat.title = `반복: ${({ off:'끔', all:'전체', one:'한 곡' })[repeatMode]}`;
    repeat.setAttribute('aria-label', repeat.title);
  });
  shuffle.addEventListener('click', () => {
    shuffled = !shuffled;
    shuffle.setAttribute('aria-pressed', String(shuffled));
    queue = shuffled ? shuffledIndexes(tracks.length, selected) : [];
    history = [];
    forwardHistory = [];
  });
  if (media) {
    const handlers = { play: () => { if (selected >= 0) requestPlay(); }, pause: () => { playbackRequest++; audio.pause(); },
      previoustrack: goPrev, nexttrack: () => goNext(),
      seekto: details => { if (!seek.disabled && Number.isFinite(details.seekTime)) audio.currentTime = Math.max(0, Math.min(audio.duration, details.seekTime)); } };
    for (const [name, handler] of Object.entries(handlers)) {
      try { media.setActionHandler(name, handler); } catch {}
    }
  }

  const catalogUrl = new URL(root.dataset.catalog, location.href);
  fetch(catalogUrl, { cache: 'no-cache', credentials: 'same-origin' })
    .then(response => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    }).then(doc => {
      const collection = groupCatalog(doc, catalogUrl);
      tracks = collection.tracks;
      if (doc.tracks.length && !tracks.length) throw new Error('재생할 수 있는 곡 정보가 없음');
      pick('count').textContent = `${tracks.length}곡`;
      if (!tracks.length) return;
      const template = pick('track-template');
      function row(item, number) {
        const index = tracks.indexOf(item);
        const el = template.content.cloneNode(true), button = el.querySelector('button');
        el.querySelector('.track-number').textContent = String(number).padStart(2, '0');
        el.querySelector('strong').textContent = item.title;
        const subtitle = el.querySelector('small');
        subtitle.textContent = [item.instrumental ? '연주곡' : '', item.date, item.message || item.description].filter(Boolean).join(' · ');
        subtitle.hidden = !subtitle.textContent;
        el.querySelector('.track-duration').textContent = item.duration ? clock(item.duration) : '—';
        const art = el.querySelector('.track-art');
        setArtwork(art.querySelector('img'), art.querySelector('span'), item.cover);
        button.addEventListener('click', () => userSelect(index));
        rows[index] = button;
        return el;
      }
      const albumTemplate = pick('album-template');
      for (const item of collection.albums) {
        const el = albumTemplate.content.cloneNode(true);
        el.querySelector('.album-copy strong').textContent = item.title;
        const concept = el.querySelector('.album-copy small');
        concept.textContent = item.concept;
        concept.hidden = !item.concept;
        el.querySelector('.album-meta small').textContent = 'EP · ' + item.tracks.length + '곡';
        const art = el.querySelector('.album-art');
        setArtwork(art.querySelector('img'), art.querySelector('span'), item.cover);
        const contents = el.querySelector('ol');
        item.tracks.forEach((track, i) => contents.append(row(track, track.trackNumber ?? i+1)));
        pick('albums').append(el);
      }
      pick('album-section').hidden = !collection.albums.length;
      collection.singles.forEach((item, i) => pick('singles').append(row(item, i+1)));
      pick('single-section').hidden = !collection.singles.length;
      list.hidden = false;
      pick('catalog-status').hidden = true;
      for (const button of [play, prev, next, repeat, shuffle, mute]) button.disabled = false;
      volume.disabled = !adjustableVolume;
      openPlayer.disabled = false;
      select(0);
      root.dataset.hasTracks = '';
    }).catch(() => {
      pick('catalog-status').textContent = '곡 목록을 불러오지 못했어요. 잠시 후 페이지를 새로고침해 주세요.';
    });
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-music]').forEach(mount);
