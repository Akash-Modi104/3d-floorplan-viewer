// Story Tour State Machine & Hybrid ElevenLabs MP3 + Web Speech Engine (v33)
// Hindi (hi-IN) default plays studio-grade pre-rendered ElevenLabs MP3s (./audio/hi/<ch>_<beat>.mp3)
// with real currentTime/duration progress, exact pause/resume, playbackRate, and next-beat preload.
// Falls back cleanly to chunked Web Speech API for English (Voice: HI->EN) or any missing MP3.

import { STORY_CHAPTERS } from './story_data.js?v=37';

const LS_KEY = 'residence_story_tour_v37';
const AUDIO_VER = '37';

function splitSentences(text, maxLen = 135) {
  if (!text) return [];
  const raw = text.match(/[^।.!?]+[।.!?]*/g) || [text];
  const out = [];
  for (const part of raw) {
    const s = part.trim();
    if (!s) continue;
    if (s.length <= maxLen) out.push(s);
    else {
      const clauses = s.split(/(?<=[,;—–])\s+/);
      let buf = '';
      for (const c of clauses) {
        if ((buf + ' ' + c).trim().length <= maxLen) buf = (buf + ' ' + c).trim();
        else { if (buf) out.push(buf); buf = c.trim(); }
      }
      if (buf) out.push(buf);
    }
  }
  return out.length ? out : [text.trim()];
}

export function createStoryEngine(hooks) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); } catch {}

  const state = {
    open: false,
    playing: false,
    chapterIdx: Math.min(STORY_CHAPTERS.length - 1, Math.max(0, Number(saved.chapterIdx) || 0)),
    beatIdx: Math.min(3, Math.max(0, Number(saved.beatIdx) || 0)),
    audioOn: saved.audioOn !== false,
    audioLang: saved.audioLang === 'en' ? 'en' : 'hi',
    voiceRate: [0.85, 1.0, 1.15, 1.3].includes(saved.voiceRate) ? saved.voiceRate : 1.0,
    visited: new Set(Array.isArray(saved.visited) ? saved.visited : []),
    chunkIdx: 0,
    chunks: [],
    currentSubtitle: '',
    beatElapsed: 0,
    beatEstSec: 12,
    autoOrbitDeg: 0,
    voiceMissingWarn: false,
    usingStudioAudio: false,
    speechGen: 0,
  };

  let chunkTimer = null;
  let audioEl = new Audio();
  audioEl.preload = 'auto';
  let preloadEl = new Audio();
  preloadEl.preload = 'auto';
  let activeAudioSrc = '';

  function mp3Url(ch, beat, lang) {
    if (lang !== 'hi') return null; // ElevenLabs studio pack ships Hindi (hi); EN uses Web Speech fallback
    return `./audio/hi/${ch.id}_${beat.id}.mp3?v=${AUDIO_VER}`;
  }

  function preloadNextBeat() {
    if (state.audioLang !== 'hi' || !state.audioOn) return;
    const ch = currentChapter();
    let nCh = state.chapterIdx, nB = state.beatIdx + 1;
    if (nB >= ch.beats.length) { nCh++; nB = 0; }
    if (nCh >= STORY_CHAPTERS.length) return;
    const nextCh = STORY_CHAPTERS[nCh];
    const u = mp3Url(nextCh, nextCh.beats[nB], 'hi');
    if (u && preloadEl.dataset?.src !== u) {
      preloadEl.dataset.src = u;
      preloadEl.src = u;
      try { preloadEl.load(); } catch {}
    }
  }

  function persist() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        chapterIdx: state.chapterIdx,
        beatIdx: state.beatIdx,
        audioOn: state.audioOn,
        audioLang: state.audioLang,
        voiceRate: state.voiceRate,
        visited: [...state.visited],
      }));
    } catch {}
  }

  function syncUrl() {
    try {
      if (!state.open) return;
      const ch = STORY_CHAPTERS[state.chapterIdx];
      const u = new URL(window.location.href);
      u.searchParams.set('tour', ch.id);
      u.searchParams.set('beat', String(state.beatIdx + 1));
      window.history.replaceState({}, '', u.toString());
    } catch {}
  }

  function pickVoice(lang) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (lang === 'hi') {
      return voices.find(v => v.lang && v.lang.toLowerCase().startsWith('hi-in'))
        || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('hi'))
        || voices.find(v => /hindi|lekha|swara|madhur|kalpana/i.test(v.name || ''))
        || null;
    }
    return voices.find(v => /en-in/i.test(v.lang))
      || voices.find(v => /samantha|daniel|google uk|aria/i.test(v.name || ''))
      || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'))
      || null;
  }

  function cancelSpeech({ resetAudio = true } = {}) {
    state.speechGen++;
    clearTimeout(chunkTimer);
    chunkTimer = null;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    try {
      audioEl.pause();
      if (resetAudio) {
        audioEl.currentTime = 0;
        activeAudioSrc = '';
      }
    } catch {}
  }

  function currentChapter() { return STORY_CHAPTERS[state.chapterIdx]; }
  function currentBeat() { return currentChapter().beats[state.beatIdx]; }

  function emit() {
    hooks.onStateChange?.({
      ...state,
      chapter: currentChapter(),
      beat: currentBeat(),
      totalChapters: STORY_CHAPTERS.length,
    });
  }

  function estimateSec(text) {
    const words = Math.max(8, (text || '').trim().split(/\s+/).length);
    return Math.max(7.5, Math.min(28, (words / 2.25) / Math.max(0.75, state.voiceRate)));
  }

  function syncSubtitleFromAudio() {
    if (!state.usingStudioAudio || !audioEl.duration || !Number.isFinite(audioEl.duration)) return;
    const frac = Math.min(0.999, Math.max(0, audioEl.currentTime / audioEl.duration));
    const idx = Math.min(state.chunks.length - 1, Math.floor(frac * state.chunks.length));
    if (idx !== state.chunkIdx) {
      state.chunkIdx = idx;
      state.currentSubtitle = state.chunks[idx];
      emit();
    }
    state.beatElapsed = audioEl.currentTime;
    state.beatEstSec = audioEl.duration;
  }

  audioEl.addEventListener('timeupdate', () => {
    if (state.open && state.usingStudioAudio) syncSubtitleFromAudio();
  });
  audioEl.addEventListener('ended', () => {
    if (state.open && state.playing && state.usingStudioAudio) {
      chunkTimer = setTimeout(() => {
        if (state.playing && state.open) nextBeat(true);
      }, 320);
    }
  });

  function playStudioMp3(ch, beat, gen, resume = false) {
    const url = mp3Url(ch, beat, state.audioLang);
    if (!url || !state.audioOn) return false;
    state.usingStudioAudio = true;
    state.voiceMissingWarn = false;
    if (!resume || activeAudioSrc !== url) {
      activeAudioSrc = url;
      audioEl.src = url;
      audioEl.currentTime = 0;
    }
    audioEl.playbackRate = state.voiceRate;
    const p = audioEl.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (gen !== state.speechGen) { try { audioEl.pause(); } catch {} return; }
        state.usingStudioAudio = true;
        preloadNextBeat();
        emit();
      }).catch((err) => {
        if (gen !== state.speechGen) return;
        // Autoplay blocked or missing file: fall back gracefully ONLY if file error (NotSupported/Network)
        const name = err?.name || '';
        if (name === 'NotAllowedError') {
          state.playing = false;
          emit();
        } else {
          state.usingStudioAudio = false;
          speakChunkAt(state.chunkIdx, gen);
        }
      });
    }
    audioEl.onerror = () => {
      if (gen !== state.speechGen || !state.playing) return;
      state.usingStudioAudio = false;
      speakChunkAt(state.chunkIdx, gen);
    };
    return true;
  }

  function speakChunkAt(idx, gen) {
    if (gen !== state.speechGen || !state.playing || !state.open) return;
    if (idx >= state.chunks.length) {
      chunkTimer = setTimeout(() => {
        if (gen !== state.speechGen || !state.playing) return;
        nextBeat(true);
      }, 450);
      return;
    }
    state.chunkIdx = idx;
    const txt = state.chunks[idx];
    state.currentSubtitle = txt;
    emit();

    if (!state.audioOn || !('speechSynthesis' in window)) {
      const readMs = Math.max(2400, (txt.length * 52) / state.voiceRate);
      chunkTimer = setTimeout(() => speakChunkAt(idx + 1, gen), readMs);
      return;
    }

    const voices = window.speechSynthesis.getVoices() || [];
    const voice = pickVoice(state.audioLang);
    state.voiceMissingWarn = (state.audioLang === 'hi' && voices.length > 0 && !voice);

    const u = new SpeechSynthesisUtterance(txt);
    u.lang = state.audioLang === 'hi' ? 'hi-IN' : 'en-IN';
    if (voice) u.voice = voice;
    u.rate = (state.audioLang === 'hi' ? 0.96 : 0.98) * state.voiceRate;
    u.pitch = 1.0;

    let done = false;
    const proceed = () => {
      if (done || gen !== state.speechGen) return;
      done = true;
      speakChunkAt(idx + 1, gen);
    };
    u.onend = proceed;
    u.onerror = () => {
      if (done || gen !== state.speechGen) return;
      done = true;
      chunkTimer = setTimeout(() => speakChunkAt(idx + 1, gen), Math.max(2600, txt.length * 50));
    };
    chunkTimer = setTimeout(proceed, Math.max(12000, txt.length * 140));
    try { window.speechSynthesis.speak(u); }
    catch { clearTimeout(chunkTimer); chunkTimer = setTimeout(proceed, Math.max(2600, txt.length * 50)); }
  }

  function startBeat(chIdx, bIdx, { resumeChunk = 0, autoplay = true, triggerCamera = true } = {}) {
    cancelSpeech({ resetAudio: true });
    state.open = true;
    state.chapterIdx = (chIdx + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;
    const ch = currentChapter();
    state.beatIdx = Math.max(0, Math.min(ch.beats.length - 1, bIdx));
    state.visited.add(ch.id);
    const beat = currentBeat();
    const script = state.audioLang === 'hi' ? beat.hi : beat.en;
    state.chunks = splitSentences(script);
    state.chunkIdx = Math.max(0, Math.min(state.chunks.length - 1, resumeChunk));
    state.currentSubtitle = state.chunks[state.chunkIdx] || beat.card;
    state.beatElapsed = 0;
    state.beatEstSec = estimateSec(script);
    state.autoOrbitDeg = beat.cam?.orbitDeg ?? 14;
    state.playing = autoplay;
    state.usingStudioAudio = false;
    persist();
    syncUrl();
    if (triggerCamera) hooks.onCameraCue?.(ch, beat);
    emit();
    if (autoplay) {
      const gen = state.speechGen;
      if (!playStudioMp3(ch, beat, gen, false)) {
        chunkTimer = setTimeout(() => speakChunkAt(state.chunkIdx, gen), 180);
      }
    }
  }

  function jumpToChapter(idOrIdx, beatIdx = 0, autoplay = true) {
    const idx = typeof idOrIdx === 'number'
      ? idOrIdx
      : STORY_CHAPTERS.findIndex(c => c.id === idOrIdx);
    startBeat(idx >= 0 ? idx : 0, beatIdx, { autoplay, triggerCamera: true });
  }

  function jumpToBeat(beatIdx) { startBeat(state.chapterIdx, beatIdx, { autoplay: true, triggerCamera: true }); }

  function nextBeat(fromAuto = false) {
    const ch = currentChapter();
    if (state.beatIdx < ch.beats.length - 1) startBeat(state.chapterIdx, state.beatIdx + 1, { autoplay: true, triggerCamera: true });
    else if (state.chapterIdx < STORY_CHAPTERS.length - 1) startBeat(state.chapterIdx + 1, 0, { autoplay: true, triggerCamera: true });
    else if (fromAuto) { state.playing = false; cancelSpeech({ resetAudio: true }); emit(); }
    else startBeat(0, 0, { autoplay: true, triggerCamera: true });
  }

  function prevBeat() {
    if (state.beatIdx > 0) startBeat(state.chapterIdx, state.beatIdx - 1, { autoplay: true, triggerCamera: true });
    else if (state.chapterIdx > 0) {
      const prevCh = STORY_CHAPTERS[state.chapterIdx - 1];
      startBeat(state.chapterIdx - 1, prevCh.beats.length - 1, { autoplay: true, triggerCamera: true });
    }
  }

  function nextChapter() { startBeat((state.chapterIdx + 1) % STORY_CHAPTERS.length, 0, { autoplay: true, triggerCamera: true }); }
  function prevChapter() { startBeat((state.chapterIdx - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length, 0, { autoplay: true, triggerCamera: true }); }

  function togglePlay() {
    if (!state.open) { startBeat(state.chapterIdx, state.beatIdx, { autoplay: true, triggerCamera: true }); return; }
    if (state.playing) {
      state.playing = false;
      cancelSpeech({ resetAudio: false });
      emit();
    } else {
      state.playing = true;
      const gen = state.speechGen;
      emit();
      if (state.usingStudioAudio && activeAudioSrc && state.audioOn) {
        playStudioMp3(currentChapter(), currentBeat(), gen, true);
      } else if (!playStudioMp3(currentChapter(), currentBeat(), gen, false)) {
        speakChunkAt(state.chunkIdx, gen);
      }
    }
  }

  function close() {
    state.open = false;
    state.playing = false;
    cancelSpeech({ resetAudio: true });
    emit();
    hooks.onClose?.();
  }

  function toggleAudioMute() {
    state.audioOn = !state.audioOn;
    persist();
    if (!state.audioOn) {
      cancelSpeech({ resetAudio: false });
      state.usingStudioAudio = false;
      emit();
      if (state.playing) {
        const gen = state.speechGen;
        chunkTimer = setTimeout(() => speakChunkAt(state.chunkIdx, gen), 180);
      }
    } else if (state.playing && state.open) {
      cancelSpeech({ resetAudio: true });
      const gen = state.speechGen;
      if (!playStudioMp3(currentChapter(), currentBeat(), gen, false)) speakChunkAt(state.chunkIdx, gen);
    } else {
      emit();
    }
  }

  function setAudioLang(lang) {
    state.audioLang = lang === 'en' ? 'en' : 'hi';
    persist();
    if (state.open) startBeat(state.chapterIdx, state.beatIdx, { resumeChunk: 0, autoplay: state.playing, triggerCamera: false });
    else emit();
  }

  function cycleVoiceRate() {
    const rates = [0.85, 1.0, 1.15, 1.3];
    state.voiceRate = rates[(rates.indexOf(state.voiceRate) + 1) % rates.length];
    audioEl.playbackRate = state.voiceRate;
    persist();
    if (state.playing && state.open && !state.usingStudioAudio) {
      cancelSpeech({ resetAudio: true });
      const gen = state.speechGen;
      speakChunkAt(state.chunkIdx, gen);
    }
    emit();
  }

  function resetProgress() {
    state.visited.clear();
    state.chapterIdx = 0;
    state.beatIdx = 0;
    persist();
    emit();
  }

  function tick(dt) {
    if (!state.open || !state.playing) return;
    if (state.usingStudioAudio && audioEl.duration && Number.isFinite(audioEl.duration)) {
      state.beatElapsed = audioEl.currentTime;
      state.beatEstSec = audioEl.duration;
    } else {
      state.beatElapsed = Math.min(state.beatEstSec, state.beatElapsed + dt);
    }
  }

  function getProgressPct() {
    const frac = state.usingStudioAudio && audioEl.duration && Number.isFinite(audioEl.duration)
      ? Math.min(0.99, audioEl.currentTime / audioEl.duration)
      : (state.chunks.length
          ? ((state.chunkIdx + Math.min(0.95, state.beatElapsed / Math.max(1, state.beatEstSec))) / (state.chunks.length + 0.2))
          : 0);
    return Math.min(100, Math.max(0, (state.beatIdx + frac) / 4 * 100));
  }

  return {
    chapters: STORY_CHAPTERS,
    getState: () => ({ ...state, chapter: currentChapter(), beat: currentBeat() }),
    getProgressPct,
    jumpToChapter,
    jumpToBeat,
    nextBeat,
    prevBeat,
    nextChapter,
    prevChapter,
    togglePlay,
    close,
    toggleAudioMute,
    setAudioLang,
    cycleVoiceRate,
    resetProgress,
    tick,
  };
}
