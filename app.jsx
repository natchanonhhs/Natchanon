    const { useState, useEffect, useRef, useMemo } = React;

    // In-Website Brand Logo & Hero Video
    const BRAND_LOGO_URL = "https://i.postimg.cc/kMTHY3W9/N.png";
    const HERO_VIDEO_URL = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4";

    // ==================== CRISP LUCIDE-STYLE ICONS ====================
    const IconArrowRight = ({ size = 16, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    );

    const IconMenu = ({ size = 22, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="4" x2="20" y1="12" y2="12" />
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="4" x2="20" y1="18" y2="18" />
      </svg>
    );

    const IconX = ({ size = 22, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    );

    const IconSun = ({ size = 18, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" /><path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" /><path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
      </svg>
    );

    const IconMoon = ({ size = 18, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    );

    const IconVolume2 = ({ size = 18, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    );

    const IconVolumeX = ({ size = 18, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="22" x2="16" y1="9" y2="15" />
        <line x1="16" x2="22" y1="9" y2="15" />
      </svg>
    );

    const IconLock = ({ size = 15, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    );

    const IconGlobe = ({ size = 15, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    );

    const IconPlus = ({ size = 16, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M5 12h14" /><path d="M12 5v14" />
      </svg>
    );

    const IconPencil = ({ size = 15, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </svg>
    );

    const IconTrash = ({ size = 15, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </svg>
    );

    const IconExternalLink = ({ size = 16, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 3h6v6" /><path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </svg>
    );

    const IconSearch = ({ size = 16, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
    );

    const IconChevronDown = ({ size = 16, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    );

    const IconChevronLeft = ({ size = 20, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m15 18-6-6 6-6" />
      </svg>
    );

    const IconChevronRight = ({ size = 20, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m9 18 6-6-6-6" />
      </svg>
    );

    const IconCheck = ({ size = 15, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );

    const IconUpload = ({ size = 16, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" x2="12" y1="3" y2="15" />
      </svg>
    );

    const IconAlertCircle = ({ size = 20, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </svg>
    );

    const IconMonitor = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    );

    const IconTablet = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
        <line x1="12" x2="12.01" y1="18" y2="18" />
      </svg>
    );

    const IconSmartphone = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </svg>
    );

    const IconLayoutGrid = ({ size = 15, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    );

    const IconHeart = ({ size = 15, filled = false, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );

    const IconMessageSquare = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );

    const IconShare2 = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
      </svg>
    );

    const IconCalendar = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
      </svg>
    );

    const IconMapPin = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );

    const IconArrowUp = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </svg>
    );

    const IconArrowDown = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </svg>
    );

    const IconCopy = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
    );

    const IconEye = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );

    const IconEyeOff = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
        <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
        <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
        <path d="m2 2 20 20" />
      </svg>
    );

    const IconGrid = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M3 15h18" />
        <path d="M9 3v18" />
        <path d="M15 3v18" />
      </svg>
    );

    const IconImage = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </svg>
    );

    const IconRotateCcw = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </svg>
    );

    const IconSave = ({ size = 14, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
        <path d="M7 3v4a1 1 0 0 0 1 1h7" />
      </svg>
    );

    const IconType = ({ size = 13, className = "" }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="9" x2="15" y1="20" y2="20" />
        <line x1="12" x2="12" y1="4" y2="20" />
      </svg>
    );

    // ==================== HYBRID PCM WAV + WEB AUDIO BUTTON & SWIMMING FISH ENGINE ====================
    const SOUND_STORAGE_KEY = "portal_sound_enabled";
    let audioCtxInstance = null;
    let audioUnlockedFlag = false;
    let lastDelegatedSoundAt = 0;

    let ambientAudioEl = null;
    let ambientAudioUrl = null;
    let ambientStartingFlag = false;
    const sfxAudioUrls = {};

    function encodePcm16MonoWav(samples, sampleRate = 22050) {
      const numSamples = samples.length;
      const dataSize = numSamples * 2;
      const buffer = new ArrayBuffer(44 + dataSize);
      const view = new DataView(buffer);
      const writeStr = (offset, str) => {
        for (let i = 0; i < str.length; i++) {
          view.setUint8(offset + i, str.charCodeAt(i));
        }
      };
      writeStr(0, "RIFF");
      view.setUint32(4, 36 + dataSize, true);
      writeStr(8, "WAVE");
      writeStr(12, "fmt ");
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      writeStr(36, "data");
      view.setUint32(40, dataSize, true);
      let offset = 44;
      for (let i = 0; i < numSamples; i++) {
        const clamped = Math.max(-1, Math.min(1, samples[i]));
        view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
        offset += 2;
      }
      return new Uint8Array(buffer);
    }

    function wavBytesToBlobUrl(wavBytes) {
      const copy = new Uint8Array(wavBytes.length);
      copy.set(wavBytes);
      const blob = new Blob([copy.buffer], { type: "audio/wav" });
      return URL.createObjectURL(blob);
    }

    function createSeededRng(seed = 1337) {
      let s = seed >>> 0;
      return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
    }

    function generateAmbientUnderwaterSamples(sampleRate = 22050, durationSec = 10) {
      const length = Math.floor(sampleRate * durationSec);
      const samples = new Float32Array(length);
      const rng = createSeededRng(202611);
      let lp1 = 0;
      let lp2 = 0;
      let lp3 = 0;
      let hpPrev = 0;
      let hpOut = 0;

      for (let i = 0; i < length; i++) {
        const t = i / sampleRate;
        const white = rng() * 2 - 1;
        const swell =
          0.78 +
          0.22 * Math.sin((2 * Math.PI * 1 * t) / durationSec) * 0.7 +
          0.12 * Math.sin((2 * Math.PI * 2 * t) / durationSec + 0.9);
        lp1 = lp1 + 0.08 * (white - lp1);
        lp2 = lp2 + 0.11 * (lp1 - lp2);
        lp3 = lp3 + 0.15 * (lp2 - lp3);
        hpOut = 0.975 * (hpOut + lp3 - hpPrev);
        hpPrev = lp3;
        samples[i] = hpOut * 0.36 * swell;
      }

      const glides = [
        { start: 1.4, dur: 1.25, amp: 0.11 },
        { start: 6.2, dur: 1.35, amp: 0.1 },
      ];
      for (const g of glides) {
        const startIdx = Math.floor(g.start * sampleRate);
        const gLen = Math.floor(g.dur * sampleRate);
        let gLp1 = 0;
        let gLp2 = 0;
        for (let j = 0; j < gLen; j++) {
          const idx = (startIdx + j) % length;
          const p = j / gLen;
          const env = Math.pow(Math.sin(Math.PI * p), 1.6);
          const noise = rng() * 2 - 1;
          const alpha = 0.11 - p * 0.05;
          gLp1 = gLp1 + alpha * (noise - gLp1);
          gLp2 = gLp2 + 0.18 * (gLp1 - gLp2);
          samples[idx] += gLp2 * env * g.amp;
        }
      }

      const bubbles = [
        { time: 0.85, f0: 270, f1: 540, dur: 0.11, amp: 0.14 },
        { time: 3.1, f0: 310, f1: 620, dur: 0.095, amp: 0.12 },
        { time: 3.3, f0: 360, f1: 690, dur: 0.085, amp: 0.09 },
        { time: 5.75, f0: 250, f1: 510, dur: 0.115, amp: 0.13 },
        { time: 8.2, f0: 295, f1: 590, dur: 0.1, amp: 0.12 },
      ];
      for (const b of bubbles) {
        const startIdx = Math.floor(b.time * sampleRate);
        const bLen = Math.floor(b.dur * sampleRate);
        let phase = 0;
        for (let j = 0; j < bLen; j++) {
          const idx = (startIdx + j) % length;
          const p = j / bLen;
          const freq = b.f0 * Math.pow(b.f1 / b.f0, p);
          phase += (2 * Math.PI * freq) / sampleRate;
          const env = Math.sin(Math.PI * p) * Math.pow(1 - p * 0.35, 1.3);
          samples[idx] += Math.sin(phase) * env * b.amp;
        }
      }

      const fadeSamples = Math.floor(sampleRate * 0.35);
      for (let i = 0; i < fadeSamples; i++) {
        const w = i / fadeSamples;
        const head = samples[i];
        const tail = samples[length - fadeSamples + i];
        samples[i] = head * w + tail * (1 - w);
      }

      for (let i = 0; i < length; i++) {
        samples[i] = Math.tanh(samples[i] * 0.95) * 0.55;
      }
      return samples;
    }

    function generateClickSamples(type = "click", sampleRate = 22050) {
      const durations = {
        click: 0.036,
        toggle: 0.068,
        open: 0.062,
        success: 0.16,
        delete: 0.075,
        snap: 0.024,
      };
      const dur = durations[type] || 0.036;
      const length = Math.floor(sampleRate * dur);
      const samples = new Float32Array(length);

      if (type === "click") {
        let phTick = 0;
        let phBody = 0;
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate;
          const attack = Math.min(1, t / 0.0015);
          const tickFreq = 1650 * Math.pow(480 / 1650, Math.min(1, t / 0.016));
          const bodyFreq = 260 * Math.pow(110 / 260, Math.min(1, t / 0.025));
          phTick += (2 * Math.PI * tickFreq) / sampleRate;
          phBody += (2 * Math.PI * bodyFreq) / sampleRate;
          const tickEnv = attack * Math.exp(-t / 0.0075);
          const bodyEnv = attack * Math.exp(-t / 0.011);
          samples[i] = Math.sin(phTick) * 0.42 * tickEnv + Math.sin(phBody) * 0.28 * bodyEnv;
        }
        return samples;
      }
      if (type === "toggle") {
        let ph1 = 0;
        let ph2 = 0;
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate;
          ph1 += (2 * Math.PI * 1150) / sampleRate;
          ph2 += (2 * Math.PI * 1550) / sampleRate;
          const e1 = t < 0.025 ? Math.min(1, t / 0.0015) * Math.exp(-t / 0.007) : 0;
          const t2 = t - 0.026;
          const e2 = t2 >= 0 ? Math.min(1, t2 / 0.0015) * Math.exp(-t2 / 0.009) : 0;
          samples[i] = Math.sin(ph1) * 0.34 * e1 + Math.sin(ph2) * 0.4 * e2;
        }
        return samples;
      }
      if (type === "open") {
        let ph = 0;
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate;
          const attack = Math.min(1, t / 0.002);
          const f = 580 * Math.pow(920 / 580, t / dur);
          ph += (2 * Math.PI * f) / sampleRate;
          samples[i] = Math.sin(ph) * 0.38 * attack * Math.exp(-t / 0.018);
        }
        return samples;
      }
      if (type === "success") {
        const notes = [
          { start: 0, dur: 0.08, freq: 660 },
          { start: 0.055, dur: 0.1, freq: 880 },
        ];
        for (const n of notes) {
          const sIdx = Math.floor(n.start * sampleRate);
          const nLen = Math.floor(n.dur * sampleRate);
          let ph = 0;
          for (let j = 0; j < nLen && sIdx + j < length; j++) {
            const t = j / sampleRate;
            const attack = Math.min(1, t / 0.002);
            ph += (2 * Math.PI * n.freq) / sampleRate;
            samples[sIdx + j] += Math.sin(ph) * 0.32 * attack * Math.exp(-t / 0.032);
          }
        }
        return samples;
      }
      if (type === "delete") {
        let ph = 0;
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate;
          const attack = Math.min(1, t / 0.002);
          const f = 380 * Math.pow(190 / 380, t / dur);
          ph += (2 * Math.PI * f) / sampleRate;
          samples[i] = Math.sin(ph) * 0.38 * attack * Math.exp(-t / 0.02);
        }
        return samples;
      }
      let ph = 0;
      for (let i = 0; i < length; i++) {
        const t = i / sampleRate;
        const attack = Math.min(1, t / 0.001);
        const f = 1400 * Math.pow(620 / 1400, t / dur);
        ph += (2 * Math.PI * f) / sampleRate;
        samples[i] = Math.sin(ph) * 0.32 * attack * Math.exp(-t / 0.006);
      }
      return samples;
    }

    function getAudioContext() {
      if (typeof window === "undefined") return null;
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      if (!audioCtxInstance || audioCtxInstance.state === "closed") {
        audioCtxInstance = new Ctor();
      }
      return audioCtxInstance;
    }

    function getAmbientAudioElement() {
      if (typeof window === "undefined" || typeof Audio === "undefined") return null;
      if (!ambientAudioEl) {
        try {
          if (!ambientAudioUrl) {
            const samples = generateAmbientUnderwaterSamples(22050, 10);
            const wav = encodePcm16MonoWav(samples, 22050);
            ambientAudioUrl = wavBytesToBlobUrl(wav);
          }
          const el = new Audio(ambientAudioUrl);
          el.loop = true;
          el.preload = "auto";
          el.volume = 0.24;
          el.playsInline = true;
          el.setAttribute("playsinline", "true");
          el.setAttribute("webkit-playsinline", "true");
          ambientAudioEl = el;
        } catch (e) {
          return null;
        }
      }
      return ambientAudioEl;
    }

    function getSfxUrl(type) {
      if (typeof window === "undefined") return null;
      if (sfxAudioUrls[type]) return sfxAudioUrls[type];
      try {
        const samples = generateClickSamples(type, 22050);
        const wav = encodePcm16MonoWav(samples, 22050);
        const url = wavBytesToBlobUrl(wav);
        sfxAudioUrls[type] = url;
        return url;
      } catch (e) {
        return null;
      }
    }

    function playHtmlSfx(type) {
      try {
        const url = getSfxUrl(type);
        if (!url || typeof Audio === "undefined") return;
        const el = new Audio(url);
        el.volume = 0.45;
        el.playsInline = true;
        const p = el.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (e) {}
    }

    function isAmbientPlaying() {
      if (!ambientAudioEl) return false;
      return !ambientAudioEl.paused && !ambientAudioEl.ended;
    }

    function startAmbientWater() {
      if (!isSoundEnabled()) return;
      const el = getAmbientAudioElement();
      if (!el || !el.paused || ambientStartingFlag) return;
      ambientStartingFlag = true;
      try {
        el.volume = 0.24;
        const promise = el.play();
        if (promise && typeof promise.then === "function") {
          promise
            .then(() => {
              ambientStartingFlag = false;
            })
            .catch(() => {
              ambientStartingFlag = false;
            });
        } else {
          ambientStartingFlag = false;
        }
      } catch (e) {
        ambientStartingFlag = false;
      }
    }

    function stopAmbientWater() {
      ambientStartingFlag = false;
      if (!ambientAudioEl) return;
      try {
        ambientAudioEl.pause();
      } catch (e) {}
    }

    function syncAmbientSound(enabled = isSoundEnabled()) {
      if (!enabled) {
        stopAmbientWater();
        return;
      }
      startAmbientWater();
    }

    function unlockAudio() {
      if (isSoundEnabled()) {
        startAmbientWater();
      }
      const ctx = getAudioContext();
      if (!ctx) return null;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      if (!audioUnlockedFlag) {
        audioUnlockedFlag = true;
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch (e) {}
      }
      return ctx;
    }

    function isSoundEnabled() {
      if (typeof window === "undefined") return true;
      try {
        const saved = localStorage.getItem(SOUND_STORAGE_KEY);
        if (saved === null) return true;
        return saved === "true";
      } catch (e) {
        return true;
      }
    }

    function setSoundEnabled(enabled) {
      if (typeof window === "undefined") return;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
      } catch (e) {}
      syncAmbientSound(enabled);
    }

    function triggerTone(ctx, type) {
      try {
        const now = ctx.currentTime;

        if (type === "click") {
          const tickOsc = ctx.createOscillator();
          const tickGain = ctx.createGain();
          tickOsc.type = "sine";
          tickOsc.frequency.setValueAtTime(1650, now);
          tickOsc.frequency.exponentialRampToValueAtTime(480, now + 0.016);
          tickGain.gain.setValueAtTime(0.001, now);
          tickGain.gain.linearRampToValueAtTime(0.3, now + 0.0015);
          tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
          tickOsc.connect(tickGain);
          tickGain.connect(ctx.destination);
          tickOsc.start(now);
          tickOsc.stop(now + 0.026);

          const bodyOsc = ctx.createOscillator();
          const bodyGain = ctx.createGain();
          bodyOsc.type = "triangle";
          bodyOsc.frequency.setValueAtTime(260, now);
          bodyOsc.frequency.exponentialRampToValueAtTime(110, now + 0.024);
          bodyGain.gain.setValueAtTime(0.001, now);
          bodyGain.gain.linearRampToValueAtTime(0.2, now + 0.0015);
          bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
          bodyOsc.connect(bodyGain);
          bodyGain.connect(ctx.destination);
          bodyOsc.start(now);
          bodyOsc.stop(now + 0.032);
          return;
        }

        if (type === "toggle") {
          [
            { offset: 0, f: 1150 },
            { offset: 0.026, f: 1550 },
          ].forEach((step) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const t = now + step.offset;
            osc.type = "sine";
            osc.frequency.setValueAtTime(step.f, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.24, t + 0.0015);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.022);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.025);
          });
          return;
        }

        if (type === "open") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(580, now);
          osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.24, now + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.056);
          return;
        }

        if (type === "success") {
          [
            { offset: 0, freq: 660 },
            { offset: 0.055, freq: 880 },
          ].forEach((n) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const t = now + n.offset;
            osc.type = "sine";
            osc.frequency.setValueAtTime(n.freq, t);
            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.22, t + 0.002);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.095);
          });
          return;
        }

        if (type === "delete") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(380, now);
          osc.frequency.exponentialRampToValueAtTime(190, now + 0.055);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.24, now + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.062);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.068);
          return;
        }

        if (type === "snap") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(1400, now);
          osc.frequency.exponentialRampToValueAtTime(620, now + 0.018);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.22, now + 0.001);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.024);
        }
      } catch (e) {}
    }

    function playSound(type = "click", fromGlobalDelegation = false) {
      if (!isSoundEnabled()) return;
      const nowMs = Date.now();
      if (fromGlobalDelegation) {
        if (nowMs - lastDelegatedSoundAt < 90) return;
        lastDelegatedSoundAt = nowMs;
      }
      startAmbientWater();
      const ctx = unlockAudio();
      if (ctx && ctx.state === "running") {
        triggerTone(ctx, type);
        return;
      }
      playHtmlSfx(type);
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
    }

    // ==================== IMAGE COMPRESSION UTILITY ====================
    function compressImageFile(file, maxDim = 720) {
      return new Promise((resolve, reject) => {
        if (!file) return reject(new Error("ไม่พบไฟล์รูปภาพ"));
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w > h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }

            const encodeCanvas = (width, height, mime, quality) => {
              const canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(width));
              canvas.height = Math.max(1, Math.round(height));
              const ctx = canvas.getContext("2d");
              if (!ctx) return "";
              if (mime === "image/jpeg") {
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
              }
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              return canvas.toDataURL(mime, quality);
            };

            const testWebp = encodeCanvas(2, 2, "image/webp", 0.8);
            const preferredMime = testWebp.startsWith("data:image/webp")
              ? "image/webp"
              : "image/jpeg";

            let currentW = w;
            let currentH = h;
            let result = encodeCanvas(currentW, currentH, preferredMime, 0.82);
            if (!result) {
              reject(new Error("ไม่สามารถประมวลผลรูปภาพได้"));
              return;
            }

            const maxDataUrlChars = 360000;
            const qualities = [0.72, 0.58, 0.45];
            for (const q of qualities) {
              if (result.length <= maxDataUrlChars) break;
              result = encodeCanvas(currentW, currentH, preferredMime, q);
            }

            let attempts = 0;
            while (
              result.length > maxDataUrlChars &&
              attempts < 4 &&
              Math.max(currentW, currentH) > 260
            ) {
              currentW = Math.round(currentW * 0.75);
              currentH = Math.round(currentH * 0.75);
              result = encodeCanvas(currentW, currentH, "image/jpeg", 0.65);
              attempts++;
            }

            resolve(result);
          };
          img.onerror = () => reject(new Error("ไม่สามารถประมวลผลไฟล์รูปภาพได้"));
          img.src = ev.target.result;
        };
        reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์ได้"));
        reader.readAsDataURL(file);
      });
    }

    // ==================== CONTENT & DATE HELPERS ====================
    const THAI_MONTHS = [
      "มกราคม",
      "กุมภาพันธ์",
      "มีนาคม",
      "เมษายน",
      "พฤษภาคม",
      "มิถุนายน",
      "กรกฎาคม",
      "สิงหาคม",
      "กันยายน",
      "ตุลาคม",
      "พฤศจิกายน",
      "ธันวาคม",
    ];

    function estimateReadingMinutes(content) {
      const trimmed = (content || "").trim();
      if (!trimmed) return 1;
      const charCount = trimmed.replace(/\s+/g, "").length;
      return Math.max(1, Math.ceil(charCount / 420));
    }

    function generateSlug(title) {
      const base = (title || "")
        .trim()
        .toLowerCase()
        .replace(/[^\u0E00-\u0E7Fa-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
      return base || "story-entry";
    }

    function extractBuddhistYear(dateStr) {
      const trimmed = (dateStr || "").trim();
      if (!trimmed) return "";

      const isoMatch = trimmed.match(/^(\d{4})/);
      if (isoMatch) {
        const yearNum = Number(isoMatch[1]);
        if (yearNum >= 2400) return String(yearNum);
        if (yearNum >= 1900) return String(yearNum + 543);
      }

      const fourDigit = trimmed.match(/(\d{4})/);
      if (fourDigit) {
        const num = Number(fourDigit[1]);
        return num >= 2400 ? String(num) : String(num + 543);
      }

      return "";
    }

    function formatFormalThaiDate(dateStr) {
      const trimmed = (dateStr || "").trim();
      if (!trimmed) return "";
      const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (!match) return trimmed;
      const rawYear = Number(match[1]);
      const monthIdx = Number(match[2]) - 1;
      const day = Number(match[3]);
      const beYear = rawYear >= 2400 ? rawYear : rawYear + 543;
      const monthName = THAI_MONTHS[monthIdx] || "";
      return `${day} ${monthName} พ.ศ. ${beYear}`;
    }

    function filterStories(stories, options) {
      const q = (options.query || "").trim().toLowerCase();
      const cat = options.category || "all";
      const tag = options.tag || "all";

      return stories.filter((story) => {
        if (cat !== "all" && story.category !== cat) return false;
        if (tag !== "all" && !(story.tags || []).includes(tag)) return false;
        if (q) {
          const hay = `${story.title || ""} ${story.content || ""} ${story.category || ""} ${(story.tags || []).join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function filterActivities(activities, options) {
      const q = (options.query || "").trim().toLowerCase();
      const cat = options.category || "all";
      const year = options.year || "all";

      return activities.filter((act) => {
        if (cat !== "all" && act.category !== cat) return false;
        if (year !== "all" && act.buddhistYear !== year) return false;
        if (q) {
          const hay = `${act.title || ""} ${act.summary || ""} ${act.location || ""} ${act.role || ""} ${act.category || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function collectGalleryFromActivitiesAndMoments(activities, moments) {
      const fromMoments = moments.filter((m) =>
        Boolean(m.imageUrl || m.caption || m.eventTitle)
      );
      const fromActivities = [];

      for (const act of activities) {
        const images = act.galleryImages || [];
        for (let i = 0; i < images.length; i++) {
          const url = images[i];
          if (!url) continue;
          const alreadyExists = fromMoments.some((m) => m.imageUrl === url);
          if (!alreadyExists) {
            const captionParts = [act.title, act.location ? `ณ ${act.location}` : ""]
              .filter(Boolean)
              .join(" ");
            fromActivities.push({
              id: `act-${act.id}-img-${i}`,
              imageUrl: url,
              caption: captionParts,
              eventTitle: act.title,
              eventDate: act.eventDate,
              location: act.location,
              category: act.category,
              isLocalSeed: act.isLocalSeed,
            });
          }
        }
      }

      return [...fromMoments, ...fromActivities];
    }

    // ==================== FREEFORM CANVAS LAYOUT ENGINE ====================
    const MIN_ELEMENT_WIDTH_PCT = 4;
    const MIN_ELEMENT_HEIGHT_PCT = 4;

    function getPublicDefaultDeviceFromWidth(width) {
      if (width < 640) return "mobile";
      return "desktop";
    }

    function snapValue(value, step) {
      if (!step || step <= 0) return Math.round(value * 10) / 10;
      return Math.round(value / step) * step;
    }

    function clampElementBounds(el) {
      const w = Math.max(MIN_ELEMENT_WIDTH_PCT, Math.min(100, el.w));
      const h = Math.max(MIN_ELEMENT_HEIGHT_PCT, Math.min(100, el.h));
      const x = Math.max(0, Math.min(100 - w, el.x));
      const y = Math.max(0, Math.min(100 - h, el.y));
      return {
        ...el,
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        w: Math.round(w * 10) / 10,
        h: Math.round(h * 10) / 10,
      };
    }

    function clampImageCrop(scale, posX, posY) {
      const s = Math.max(1, Math.min(3, Math.round((scale ?? 1) * 100) / 100));
      const px = Math.max(0, Math.min(100, Math.round((posX ?? 50) * 10) / 10));
      const py = Math.max(0, Math.min(100, Math.round((posY ?? 50) * 10) / 10));
      return { imageScale: s, imagePosX: px, imagePosY: py };
    }

    function applyAspectRatioPreset(el, aspectRatio, canvasWidthPx, canvasHeightPx) {
      if (!aspectRatio || canvasWidthPx <= 0 || canvasHeightPx <= 0) return el;
      const boxWidthPx = (el.w / 100) * canvasWidthPx;
      const targetHeightPx = boxWidthPx / aspectRatio;
      let newH = (targetHeightPx / canvasHeightPx) * 100;
      let newW = el.w;

      if (el.y + newH > 100) {
        newH = Math.max(MIN_ELEMENT_HEIGHT_PCT, 100 - el.y);
        const maxHeightPx = (newH / 100) * canvasHeightPx;
        const adjustedWidthPx = maxHeightPx * aspectRatio;
        newW = Math.min(100 - el.x, (adjustedWidthPx / canvasWidthPx) * 100);
      }

      return clampElementBounds({
        ...el,
        w: newW,
        h: newH,
      });
    }

    function applyDragDelta(el, dxPct, dyPct, snapStep = 1) {
      const rawX = el.x + dxPct;
      const rawY = el.y + dyPct;
      const snappedX = snapStep > 0 ? snapValue(rawX, snapStep) : rawX;
      const snappedY = snapStep > 0 ? snapValue(rawY, snapStep) : rawY;
      return clampElementBounds({
        ...el,
        x: snappedX,
        y: snappedY,
      });
    }

    function applyResizeDelta(el, handle, dxPct, dyPct, snapStep = 1) {
      let { x, y, w, h } = el;
      const right = x + w;
      const bottom = y + h;

      if (handle.includes("e")) {
        const newW = snapValue(w + dxPct, snapStep);
        w = Math.max(MIN_ELEMENT_WIDTH_PCT, Math.min(100 - x, newW));
      }
      if (handle.includes("s")) {
        const newH = snapValue(h + dyPct, snapStep);
        h = Math.max(MIN_ELEMENT_HEIGHT_PCT, Math.min(100 - y, newH));
      }
      if (handle.includes("w")) {
        const rawX = snapValue(x + dxPct, snapStep);
        const clampedX = Math.max(0, Math.min(right - MIN_ELEMENT_WIDTH_PCT, rawX));
        w = right - clampedX;
        x = clampedX;
      }
      if (handle.includes("n")) {
        const rawY = snapValue(y + dyPct, snapStep);
        const clampedY = Math.max(0, Math.min(bottom - MIN_ELEMENT_HEIGHT_PCT, rawY));
        h = bottom - clampedY;
        y = clampedY;
      }

      return clampElementBounds({ ...el, x, y, w, h });
    }

    function bringForward(elements, id) {
      const maxZ = elements.reduce((m, e) => Math.max(m, e.zIndex), 1);
      return elements.map((el) => (el.id === id ? { ...el, zIndex: maxZ + 1 } : el));
    }

    function sendBackward(elements, id) {
      const minZ = elements.reduce((m, e) => Math.min(m, e.zIndex), 1);
      const nextZ = Math.max(1, minZ - 1);
      return elements.map((el) => {
        if (el.id === id) return { ...el, zIndex: 1 };
        return { ...el, zIndex: el.zIndex >= nextZ ? el.zIndex + 1 : el.zIndex };
      });
    }

    function hasElementContent(el, milestones) {
      if (el.type === "milestones") {
        return Boolean(milestones && milestones.length > 0);
      }
      if (el.type === "stat") {
        return Boolean((el.content || "").trim() || (el.subContent || "").trim());
      }
      if (el.type === "skills") {
        return Boolean((el.content || "").trim() || (el.subContent || "").trim());
      }
      return Boolean((el.content || "").trim());
    }

    function cloneLayoutToDevice(source, targetDevice) {
      if (targetDevice === "desktop") {
        return {
          canvasHeight: source.canvasHeight,
          canvasWidthPct: source.canvasWidthPct ?? 100,
          elements: source.elements.map((e) => ({ ...e })),
        };
      }
      if (targetDevice === "tablet") {
        return {
          canvasHeight: Math.max(420, source.canvasHeight),
          canvasWidthPct: 100,
          elements: source.elements.map((e) =>
            clampElementBounds({
              ...e,
              fontSize: Math.max(12, Math.round(e.fontSize * 0.92)),
            })
          ),
        };
      }
      const sorted = [...source.elements].sort((a, b) => a.y - b.y || a.x - b.x);
      let cursorY = 3;
      const stepH = Math.floor(90 / Math.max(1, sorted.length));
      return {
        canvasHeight: Math.max(460, sorted.length * 145),
        canvasWidthPct: 100,
        elements: sorted.map((el, idx) => {
          const h = el.type === "image" ? Math.max(20, stepH) : Math.max(11, stepH - 2);
          const mapped = clampElementBounds({
            ...el,
            x: 4,
            y: Math.min(90, cursorY),
            w: 92,
            h: Math.min(34, h),
            fontSize: Math.max(12, Math.min(24, Math.round(el.fontSize * 0.82))),
            zIndex: idx + 1,
          });
          cursorY += mapped.h + 3;
          return mapped;
        }),
      };
    }

    function createDefaultCanvasLayouts(profile) {
      const name = (profile?.fullName || "").trim();
      const role = (profile?.role || "").trim();
      const bio = (profile?.bio || "").trim();
      const avatar = (profile?.avatarUrl || "").trim();
      const education = (profile?.education || "").trim();
      const skills = (profile?.skills || "").trim();
      const services = (profile?.services || "").trim();

      const statItems = [
        {
          id: "el-stat1",
          label: "สถิติที่หนึ่ง",
          val: (profile?.stat1Value || "").trim(),
          lbl: (profile?.stat1Label || "").trim(),
        },
        {
          id: "el-stat2",
          label: "สถิติที่สอง",
          val: (profile?.stat2Value || "").trim(),
          lbl: (profile?.stat2Label || "").trim(),
        },
        {
          id: "el-stat3",
          label: "สถิติที่สาม",
          val: (profile?.stat3Value || "").trim(),
          lbl: (profile?.stat3Label || "").trim(),
        },
      ].filter((s) => s.val || s.lbl);

      const hasStats = statItems.length > 0;
      const hasEdu = Boolean(education);
      const hasSkills = Boolean(skills || services);
      const hasExtraRows = hasStats || hasSkills;

      const desktopElements = [];
      const rightX = avatar ? 28 : 3;
      const rightW = avatar ? 70 : 94;

      const desktopTopHeight = bio || (hasEdu && hasSkills) ? 310 : 280;
      const desktopStatsRowHeight = hasStats ? 120 : 0;
      const desktopBottomRowHeight = hasEdu || hasSkills ? 165 : 0;

      const compactMode = !bio && !hasStats && !hasSkills;
      const desktopHeight = compactMode
        ? 320
        : desktopTopHeight +
          (hasStats ? desktopStatsRowHeight : 0) +
          (hasEdu || hasSkills ? desktopBottomRowHeight : 0);

      if (avatar) {
        desktopElements.push({
          id: "el-avatar",
          type: "image",
          label: "ภาพประจำตัว",
          x: 2,
          y: 7,
          w: 23,
          h: compactMode ? 86 : 44,
          zIndex: 2,
          visible: true,
          content: avatar,
          fontSize: 14,
          fontWeight: "400",
          textAlign: "center",
          surface: "card",
          radius: 16,
          imageFit: "cover",
          imageScale: 1,
          imagePosX: 50,
          imagePosY: 50,
        });
      }

      let rightY = compactMode ? 12 : 5;
      if (role) {
        desktopElements.push({
          id: "el-role",
          type: "text",
          label: "ตำแหน่งและบทบาท",
          x: rightX,
          y: rightY,
          w: rightW,
          h: compactMode ? 12 : 7,
          zIndex: 2,
          visible: true,
          content: role,
          fontSize: 13,
          fontWeight: "500",
          textAlign: "left",
          surface: "transparent",
          radius: 8,
        });
        rightY += compactMode ? 14 : 8;
      }

      if (name) {
        desktopElements.push({
          id: "el-name",
          type: "heading",
          label: "ชื่อและนามสกุล",
          x: rightX,
          y: rightY,
          w: rightW,
          h: compactMode ? 22 : 12,
          zIndex: 3,
          visible: true,
          content: name,
          fontSize: 34,
          fontWeight: "700",
          textAlign: "left",
          surface: "transparent",
          radius: 8,
        });
        rightY += compactMode ? 26 : 13;
      }

      if (bio) {
        desktopElements.push({
          id: "el-bio",
          type: "text",
          label: "คำแนะนำตัวและแนวคิด",
          x: rightX,
          y: rightY,
          w: rightW,
          h: hasExtraRows ? 24 : 56,
          zIndex: 2,
          visible: true,
          content: bio,
          fontSize: 15,
          fontWeight: "400",
          textAlign: "left",
          surface: "card",
          radius: 16,
        });
      } else if (hasEdu && compactMode) {
        desktopElements.push({
          id: "el-edu",
          type: "card",
          label: "การศึกษาและสังกัด",
          x: rightX,
          y: rightY + 2,
          w: rightW,
          h: 36,
          zIndex: 2,
          visible: true,
          content: education,
          subContent: "การศึกษาและสังกัด",
          fontSize: 14,
          fontWeight: "400",
          textAlign: "left",
          surface: "card",
          radius: 16,
        });
      }

      let rowY = 53;
      if (hasStats) {
        const statW = Math.floor((96 - (statItems.length - 1) * 2) / statItems.length);
        statItems.forEach((st, idx) => {
          desktopElements.push({
            id: st.id,
            type: "stat",
            label: st.label,
            x: 2 + idx * (statW + 2),
            y: rowY,
            w: statW,
            h: hasEdu || hasSkills ? 17 : 38,
            zIndex: 2,
            visible: true,
            content: st.val || "-",
            subContent: st.lbl,
            fontSize: 22,
            fontWeight: "600",
            textAlign: "left",
            surface: "card",
            radius: 16,
          });
        });
        rowY += 20;
      }

      if (hasEdu && !compactMode) {
        desktopElements.push({
          id: "el-edu",
          type: "card",
          label: "การศึกษาและสังกัด",
          x: 2,
          y: rowY,
          w: hasSkills ? 47 : 96,
          h: 96 - rowY,
          zIndex: 2,
          visible: true,
          content: education,
          subContent: "การศึกษาและสังกัด",
          fontSize: 14,
          fontWeight: "400",
          textAlign: "left",
          surface: "card",
          radius: 16,
        });
      }

      if (hasSkills) {
        desktopElements.push({
          id: "el-skills",
          type: "skills",
          label: "ทักษะและความเชี่ยวชาญ",
          x: hasEdu ? 51 : 2,
          y: rowY,
          w: hasEdu ? 47 : 96,
          h: 96 - rowY,
          zIndex: 2,
          visible: true,
          content: skills,
          subContent: services,
          fontSize: 13,
          fontWeight: "500",
          textAlign: "left",
          surface: "card",
          radius: 16,
        });
      }

      const desktop = {
        canvasHeight: desktopHeight,
        canvasWidthPct: 100,
        elements: desktopElements,
      };

      const tablet = {
        canvasHeight: Math.max(360, desktopHeight + 60),
        canvasWidthPct: 100,
        elements: desktopElements.map((el) =>
          clampElementBounds({
            ...el,
            fontSize: el.type === "heading" ? Math.min(28, el.fontSize) : el.fontSize,
          })
        ),
      };

      const mobileElements = [];
      let mobCursorPx = 20;
      const mobileDefs = [];

      for (const el of desktopElements) {
        let pxH = 95;
        if (el.type === "image") pxH = 220;
        else if (el.id === "el-role") pxH = 38;
        else if (el.type === "heading") pxH = 56;
        else if (el.id === "el-bio") pxH = 220;
        else if (el.type === "stat") pxH = 105;
        else if (el.type === "card") pxH = 115;
        else if (el.type === "skills") pxH = 140;

        mobileDefs.push({ el, pxH });
        mobCursorPx += pxH + 14;
      }

      const mobileHeight = Math.max(320, mobCursorPx + 12);
      let accY = 18;
      for (const { el, pxH } of mobileDefs) {
        const yPct = (accY / mobileHeight) * 100;
        const hPct = (pxH / mobileHeight) * 100;
        const isAvatar = el.type === "image";
        mobileElements.push(
          clampElementBounds({
            ...el,
            x: isAvatar ? 24 : 4,
            y: yPct,
            w: isAvatar ? 52 : 92,
            h: hPct,
            textAlign:
              el.id === "el-role" || el.type === "heading" ? "center" : el.textAlign,
            fontSize:
              el.type === "heading"
                ? 24
                : el.type === "stat"
                  ? 18
                  : Math.max(12, el.fontSize - 1),
          })
        );
        accY += pxH + 14;
      }

      const mobile = {
        canvasHeight: mobileHeight,
        canvasWidthPct: 100,
        elements: mobileElements,
      };

      return { desktop, tablet, mobile };
    }

    // ==================== FREEFORM PROFILE CANVAS COMPONENT ====================
    function renderCanvasElementContent(el, isDark, milestones) {
      if (el.type === "image") {
        const fitClass = el.imageFit === "contain" ? "object-contain" : "object-cover";
        const { imageScale, imagePosX, imagePosY } = clampImageCrop(
          el.imageScale,
          el.imagePosX,
          el.imagePosY
        );
        return el.content ? (
          <div
            className="w-full h-full overflow-hidden"
            style={{ borderRadius: `${el.radius}px` }}
          >
            <img
              src={el.content}
              alt={el.label || "ภาพประกอบข้อมูลส่วนตัว"}
              loading="lazy"
              referrerPolicy="no-referrer"
              style={{
                objectPosition: `${imagePosX}% ${imagePosY}%`,
                transform: imageScale !== 1 ? `scale(${imageScale})` : undefined,
                transformOrigin: `${imagePosX}% ${imagePosY}%`,
              }}
              className={`w-full h-full ${fitClass} transition-transform duration-150`}
            />
          </div>
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center text-sm font-medium ${
              isDark ? "bg-zinc-900 text-zinc-400" : "bg-zinc-100 text-zinc-500"
            }`}
            style={{ borderRadius: `${el.radius}px` }}
          >
            {el.label || "พื้นที่รูปภาพ"}
          </div>
        );
      }

      if (el.type === "heading") {
        return (
          <div
            className="w-full h-full flex items-center overflow-hidden"
            style={{
              justifyContent:
                el.textAlign === "center"
                  ? "center"
                  : el.textAlign === "right"
                    ? "flex-end"
                    : "flex-start",
              textAlign: el.textAlign,
            }}
          >
            <h3
              className="tracking-tight leading-tight break-words w-full"
              style={{
                fontSize: `${el.fontSize}px`,
                fontWeight: el.fontWeight,
              }}
            >
              {el.content}
            </h3>
          </div>
        );
      }

      if (el.type === "stat") {
        return (
          <div
            className="w-full h-full flex flex-col justify-center overflow-hidden"
            style={{ textAlign: el.textAlign }}
          >
            <div
              className="font-mono-tabular tracking-tight leading-tight truncate"
              style={{
                fontSize: `${el.fontSize}px`,
                fontWeight: el.fontWeight,
              }}
            >
              {el.content || "-"}
            </div>
            {el.subContent && (
              <div
                className={`text-xs sm:text-sm mt-1.5 leading-snug line-clamp-2 ${
                  isDark ? "text-zinc-400" : "text-zinc-600"
                }`}
              >
                {el.subContent}
              </div>
            )}
          </div>
        );
      }

      if (el.type === "skills") {
        const items = (el.content || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        return (
          <div className="w-full h-full flex flex-col justify-between overflow-y-auto pr-1">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-75">
                {el.label || "ทักษะและความเชี่ยวชาญ"}
              </div>
              <div
                className="leading-snug"
                style={{ fontSize: `${el.fontSize}px`, fontWeight: el.fontWeight }}
              >
                {items.join(" · ")}
              </div>
            </div>
            {el.subContent && (
              <div
                className={`text-xs mt-2 pt-2 border-t leading-relaxed ${
                  isDark
                    ? "border-white/10 text-zinc-400"
                    : "border-zinc-200 text-zinc-600"
                }`}
              >
                {el.subContent}
              </div>
            )}
          </div>
        );
      }

      if (el.type === "milestones") {
        const list = milestones || [];
        return (
          <div className="w-full h-full flex flex-col justify-start overflow-y-auto pr-1">
            <div className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-75">
              {el.label || "ลำดับเหตุการณ์สำคัญ"}
            </div>
            <div className="space-y-2">
              {list.map((m, idx) => (
                <div key={idx} className="text-xs leading-relaxed">
                  <span className="font-semibold font-mono-tabular">{m.year}</span>
                  <span className="mx-1.5 opacity-50">·</span>
                  <span className="font-medium">{m.title}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (el.type === "card") {
        return (
          <div
            className="w-full h-full flex flex-col overflow-y-auto pr-1"
            style={{ textAlign: el.textAlign }}
          >
            <div className="my-auto w-full">
              {el.subContent && (
                <div className="text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-75">
                  {el.subContent}
                </div>
              )}
              <p
                className="leading-relaxed whitespace-pre-line"
                style={{
                  fontSize: `${el.fontSize}px`,
                  fontWeight: el.fontWeight,
                }}
              >
                {el.content}
              </p>
            </div>
          </div>
        );
      }

      return (
        <div
          className="w-full h-full flex flex-col overflow-y-auto pr-1"
          style={{ textAlign: el.textAlign }}
        >
          <div className="my-auto w-full">
            <p
              className="leading-relaxed whitespace-pre-line w-full"
              style={{
                fontSize: `${el.fontSize}px`,
                fontWeight: el.fontWeight,
              }}
            >
              {el.content}
            </p>
          </div>
        </div>
      );
    }

    function getElementSurfaceClass(surface, isDark) {
      if (surface === "transparent") return "bg-transparent border-transparent";
      if (surface === "elevated") {
        return isDark
          ? "bg-zinc-900 border border-white/15 shadow-lg"
          : "bg-white border border-zinc-200 shadow-md";
      }
      if (surface === "accent") {
        return isDark
          ? "bg-white text-black border border-white"
          : "bg-zinc-950 text-white border border-zinc-950";
      }
      return isDark
        ? "bg-zinc-950/90 border border-white/10"
        : "bg-white border border-zinc-200";
    }

    function FreeformProfileCanvas({
      isDark,
      profile,
      isAdmin,
      onEditProfile,
      onOpenDesigner,
    }) {
      const [detectedDevice, setDetectedDevice] = useState(() =>
        typeof window !== "undefined"
          ? getPublicDefaultDeviceFromWidth(window.innerWidth)
          : "desktop"
      );
      const [previewOverride, setPreviewOverride] = useState(null);

      useEffect(() => {
        const handleResize = () => {
          setDetectedDevice(getPublicDefaultDeviceFromWidth(window.innerWidth));
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
      }, []);

      const layouts = profile.canvasLayouts || createDefaultCanvasLayouts(profile);
      const activeDevice = previewOverride || detectedDevice;
      const activeLayout = layouts[activeDevice] || layouts.desktop;
      const visibleElements = [...(activeLayout.elements || [])]
        .filter((el) => el.visible && hasElementContent(el, profile.milestones))
        .sort((a, b) => a.zIndex - b.zIndex);

      const hasMilestones = Boolean(profile.milestones && profile.milestones.length > 0);
      const hasAnyAboutData = visibleElements.length > 0 || hasMilestones;

      if (!hasAnyAboutData && !isAdmin) {
        return null;
      }

      const deviceLabel =
        activeDevice === "desktop"
          ? "มุมมองคอมพิวเตอร์"
          : activeDevice === "tablet"
            ? "มุมมองแท็บเล็ต"
            : "มุมมองโทรศัพท์มือถือ";

      const baseMaxWidth =
        previewOverride === "mobile"
          ? 410
          : previewOverride === "tablet"
            ? 820
            : null;
      const widthPct = Math.max(40, Math.min(100, activeLayout.canvasWidthPct ?? 100));

      const deviceButtons = [
        { id: "desktop", label: "คอมพิวเตอร์", Icon: IconMonitor },
        { id: "tablet", label: "แท็บเล็ต", Icon: IconTablet },
        { id: "mobile", label: "มือถือ", Icon: IconSmartphone },
      ];

      return (
        <section
          id="about-section"
          className={`border-t transition-colors duration-300 ${
            isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50/70"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-20 md:px-12 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div
                  className={`text-xs uppercase tracking-widest mb-2 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  01 / ข้อมูลส่วนตัวและเรื่องราว
                </div>
                <h2 className="text-2xl sm:text-4xl font-medium tracking-tight">
                  ประวัติส่วนตัวและแนวคิดการพัฒนาเว็บเล่าเรื่อง
                </h2>
                <p
                  className={`text-sm sm:text-base mt-2 max-w-2xl leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  แสดงผลตามการจัดวางตำแหน่งและขนาดเฉพาะอุปกรณ์ กำลังแสดงผลใน{deviceLabel}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {isAdmin && (
                  <>
                    <div
                      className={`inline-flex items-center p-1 rounded-lg border ${
                        isDark
                          ? "border-white/15 bg-zinc-950"
                          : "border-zinc-200 bg-white"
                      }`}
                    >
                      {deviceButtons.map(({ id, label, Icon }) => {
                        const active = activeDevice === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              playSound("toggle");
                              setPreviewOverride(id === detectedDevice ? null : id);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                              active
                                ? isDark
                                  ? "bg-white text-black"
                                  : "bg-zinc-950 text-white"
                                : isDark
                                  ? "text-zinc-400 hover:text-white"
                                  : "text-zinc-600 hover:text-zinc-950"
                            }`}
                          >
                            <Icon size={13} />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        playSound("open");
                        onOpenDesigner();
                      }}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-transform hover:scale-[1.02] whitespace-nowrap ${
                        isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                      }`}
                    >
                      <IconLayoutGrid size={15} />
                      <span>จัดวางตำแหน่งอิสระ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playSound("open");
                        onEditProfile();
                      }}
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                        isDark
                          ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                          : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
                      }`}
                    >
                      <IconPencil size={15} />
                      <span>แก้ไขข้อมูลส่วนตัว</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {visibleElements.length > 0 ? (
              <div className="w-full flex justify-center">
                <div
                  data-testid="freeform-profile-canvas"
                  data-device={activeDevice}
                  style={{
                    height: `${activeLayout.canvasHeight}px`,
                    width: `${widthPct}%`,
                    maxWidth: baseMaxWidth ? `${baseMaxWidth}px` : "100%",
                  }}
                  className={`relative rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isDark
                      ? "border-white/10 bg-zinc-950/60"
                      : "border-zinc-200 bg-white shadow-sm"
                  }`}
                >
                  {visibleElements.map((el) => {
                    const surfaceClass = getElementSurfaceClass(el.surface, isDark);
                    const padClass =
                      el.type === "image"
                        ? "p-0"
                        : el.surface === "transparent"
                          ? "px-1 py-0.5"
                          : "p-4 sm:p-5";
                    return (
                      <div
                        key={el.id}
                        style={{
                          left: `${el.x}%`,
                          top: `${el.y}%`,
                          width: `${el.w}%`,
                          height: `${el.h}%`,
                          zIndex: el.zIndex,
                          borderRadius: `${el.radius}px`,
                        }}
                        className={`absolute overflow-hidden transition-all duration-200 ${surfaceClass} ${padClass}`}
                      >
                        {renderCanvasElementContent(el, isDark, profile.milestones)}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              isAdmin && (
                <div
                  className={`rounded-2xl border p-10 text-center ${
                    isDark
                      ? "border-white/10 bg-zinc-950/60 text-zinc-400"
                      : "border-zinc-200 bg-white text-zinc-500"
                  }`}
                >
                  <p className={`text-sm font-medium mb-1 ${isDark ? "text-white" : "text-zinc-900"}`}>
                    ยังไม่มีข้อมูลส่วนตัวที่บันทึกไว้
                  </p>
                  <p className="text-xs">
                    กดปุ่มแก้ไขข้อมูลส่วนตัวหรือจัดวางตำแหน่งอิสระด้านบนเพื่อเพิ่มข้อมูลที่ต้องการแสดงผล
                  </p>
                </div>
              )
            )}

            {hasMilestones && (
              <div className="mt-10">
                <div
                  className={`rounded-2xl border p-6 sm:p-8 ${
                    isDark
                      ? "border-white/10 bg-zinc-950"
                      : "border-zinc-200 bg-white"
                  }`}
                >
                  <div
                    className={`text-xs uppercase tracking-widest mb-2 ${
                      isDark ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    เส้นทางการเรียนรู้และลำดับเหตุการณ์สำคัญ
                  </div>
                  <h3 className="text-xl font-medium tracking-tight mb-6">
                    ไทม์ไลน์พัฒนาการส่วนตัว
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(profile.milestones || []).map((item, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl border p-5 ${
                          isDark ? "border-white/10 bg-black/50" : "border-zinc-200 bg-zinc-50/70"
                        }`}
                      >
                        <div
                          className={`text-xs font-mono-tabular mb-1 ${
                            isDark ? "text-zinc-400" : "text-zinc-500"
                          }`}
                        >
                          {item.year}
                        </div>
                        <div className="text-base font-medium mb-1.5">{item.title}</div>
                        <p
                          className={`text-sm leading-relaxed ${
                            isDark ? "text-zinc-400" : "text-zinc-600"
                          }`}
                        >
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      );
    }

    // ==================== CANVAS DESIGNER STUDIO MODAL ====================
    const RESIZE_HANDLES = [
      { handle: "nw", className: "-top-1.5 -left-1.5 cursor-nwse-resize" },
      { handle: "n", className: "-top-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize" },
      { handle: "ne", className: "-top-1.5 -right-1.5 cursor-nesw-resize" },
      { handle: "e", className: "top-1/2 -right-1.5 -translate-y-1/2 cursor-ew-resize" },
      { handle: "se", className: "-bottom-1.5 -right-1.5 cursor-nwse-resize" },
      { handle: "s", className: "-bottom-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize" },
      { handle: "sw", className: "-bottom-1.5 -left-1.5 cursor-nesw-resize" },
      { handle: "w", className: "top-1/2 -left-1.5 -translate-y-1/2 cursor-ew-resize" },
    ];

    function CanvasDesignerModal({ isDark, profile, onClose, onSave, onError }) {
      const [layouts, setLayouts] = useState(() => {
        const base = profile.canvasLayouts || createDefaultCanvasLayouts(profile);
        return JSON.parse(JSON.stringify(base));
      });
      const [activeDevice, setActiveDevice] = useState("desktop");
      const [selectedId, setSelectedId] = useState(
        () => layouts.desktop.elements[0]?.id || null
      );
      const [snapEnabled, setSnapEnabled] = useState(false);
      const [showGrid, setShowGrid] = useState(true);
      const [saving, setSaving] = useState(false);

      const canvasRef = useRef(null);
      const imageInputRef = useRef(null);
      const interactionRef = useRef(null);

      const currentLayout = layouts[activeDevice];
      const selectedEl = currentLayout.elements.find((e) => e.id === selectedId) || null;

      useEffect(() => {
        const first = layouts[activeDevice].elements[0]?.id || null;
        setSelectedId((prev) =>
          layouts[activeDevice].elements.some((e) => e.id === prev) ? prev : first
        );
      }, [activeDevice, layouts]);

      useEffect(() => {
        const handlePointerMove = (ev) => {
          const active = interactionRef.current;
          if (!active) return;

          if (active.mode === "canvas-height") {
            const nextH = Math.max(
              220,
              Math.min(
                1600,
                Math.round((active.startCanvasHeight || 540) + (ev.clientY - active.startClientY))
              )
            );
            setLayouts((prev) => ({
              ...prev,
              [activeDevice]: {
                ...prev[activeDevice],
                canvasHeight: nextH,
              },
            }));
            return;
          }

          const canvasEl = canvasRef.current;
          if (!canvasEl || !active.elementId || !active.startEl) return;

          const rect = canvasEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const dxPct = ((ev.clientX - active.startClientX) / rect.width) * 100;
          const dyPct = ((ev.clientY - active.startClientY) / rect.height) * 100;
          const step = snapEnabled ? 1 : 0;

          const updated =
            active.mode === "drag"
              ? applyDragDelta(active.startEl, dxPct, dyPct, step)
              : applyResizeDelta(
                  active.startEl,
                  active.handle || "se",
                  dxPct,
                  dyPct,
                  step
                );

          setLayouts((prev) => ({
            ...prev,
            [activeDevice]: {
              ...prev[activeDevice],
              elements: prev[activeDevice].elements.map((item) =>
                item.id === active.elementId ? updated : item
              ),
            },
          }));
        };

        const handlePointerUp = () => {
          if (interactionRef.current) {
            playSound("snap");
            interactionRef.current = null;
          }
        };

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
        return () => {
          window.removeEventListener("pointermove", handlePointerMove);
          window.removeEventListener("pointerup", handlePointerUp);
        };
      }, [activeDevice, snapEnabled]);

      const updateSelected = (patch) => {
        if (!selectedId) return;
        setLayouts((prev) => ({
          ...prev,
          [activeDevice]: {
            ...prev[activeDevice],
            elements: prev[activeDevice].elements.map((item) =>
              item.id === selectedId ? clampElementBounds({ ...item, ...patch }) : item
            ),
          },
        }));
      };

      const addNewElement = (type) => {
        playSound("click");
        const id = `el-${Date.now()}`;
        const maxZ = currentLayout.elements.reduce((m, e) => Math.max(m, e.zIndex), 1);
        const defaults = {
          heading: {
            label: "หัวข้อใหม่",
            content: "หัวข้อข้อมูลส่วนตัว",
            w: 44,
            h: 12,
            fontSize: 26,
            fontWeight: "700",
            surface: "transparent",
          },
          text: {
            label: "กล่องข้อความใหม่",
            content: "พิมพ์ข้อความแนะนำตัวหรือรายละเอียดเพิ่มเติมที่นี่",
            w: 46,
            h: 18,
            fontSize: 15,
            fontWeight: "400",
            surface: "card",
          },
          image: {
            label: "รูปภาพใหม่",
            content: BRAND_LOGO_URL,
            w: 24,
            h: 34,
            fontSize: 14,
            fontWeight: "400",
            surface: "card",
            imageFit: "cover",
          },
          stat: {
            label: "กล่องข้อมูลสรุป",
            content: "100 คะแนน",
            subContent: "คำอธิบายประกอบ",
            w: 28,
            h: 18,
            fontSize: 22,
            fontWeight: "600",
            surface: "card",
          },
          skills: {
            label: "รายการทักษะ",
            content: "React, TypeScript, Firebase, การออกแบบระบบ",
            subContent: "ขอบเขตความเชี่ยวชาญ",
            w: 45,
            h: 20,
            fontSize: 13,
            fontWeight: "500",
            surface: "card",
          },
          milestones: {
            label: "ไทม์ไลน์ชีวิต",
            content: "ลำดับเหตุการณ์สำคัญ",
            w: 45,
            h: 26,
            fontSize: 13,
            fontWeight: "400",
            surface: "card",
          },
          card: {
            label: "กรอบข้อมูลเฉพาะเรื่อง",
            subContent: "หัวข้อย่อย",
            content: "รายละเอียดข้อมูลเพิ่มเติมสำหรับจัดวางบนผัง",
            w: 42,
            h: 20,
            fontSize: 14,
            fontWeight: "400",
            surface: "elevated",
          },
        };

        const spec = defaults[type] || defaults.text;
        const newEl = clampElementBounds({
          id,
          type,
          label: spec.label || "องค์ประกอบใหม่",
          x: 8,
          y: 8,
          w: spec.w || 32,
          h: spec.h || 16,
          zIndex: maxZ + 1,
          visible: true,
          content: spec.content || "",
          subContent: spec.subContent || "",
          fontSize: spec.fontSize || 14,
          fontWeight: spec.fontWeight || "400",
          textAlign: "left",
          surface: spec.surface || "card",
          radius: 16,
          imageFit: spec.imageFit || "cover",
        });

        setLayouts((prev) => ({
          ...prev,
          [activeDevice]: {
            ...prev[activeDevice],
            elements: [...prev[activeDevice].elements, newEl],
          },
        }));
        setSelectedId(id);
      };

      const duplicateSelected = () => {
        if (!selectedEl) return;
        playSound("click");
        const id = `el-${Date.now()}`;
        const maxZ = currentLayout.elements.reduce((m, e) => Math.max(m, e.zIndex), 1);
        const copy = clampElementBounds({
          ...selectedEl,
          id,
          label: `${selectedEl.label} สำเนา`,
          x: selectedEl.x + 3,
          y: selectedEl.y + 3,
          zIndex: maxZ + 1,
        });
        setLayouts((prev) => ({
          ...prev,
          [activeDevice]: {
            ...prev[activeDevice],
            elements: [...prev[activeDevice].elements, copy],
          },
        }));
        setSelectedId(id);
      };

      const deleteSelected = () => {
        if (!selectedId) return;
        playSound("delete");
        setLayouts((prev) => {
          const remaining = prev[activeDevice].elements.filter(
            (e) => e.id !== selectedId
          );
          setSelectedId(remaining[0]?.id || null);
          return {
            ...prev,
            [activeDevice]: {
              ...prev[activeDevice],
              elements: remaining,
            },
          };
        });
      };

      const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 720);
          playSound("success");
          updateSelected({ content: dataUrl });
        } catch (err) {
          onError(err?.message || "ไม่สามารถอัปโหลดรูปภาพได้");
        }
      };

      const handleCopyFromDesktop = () => {
        playSound("toggle");
        const converted = cloneLayoutToDevice(layouts.desktop, activeDevice);
        setLayouts((prev) => ({
          ...prev,
          [activeDevice]: converted,
        }));
      };

      const handleResetAll = () => {
        playSound("delete");
        const fresh = createDefaultCanvasLayouts(profile);
        setLayouts(fresh);
        setSelectedId(fresh[activeDevice].elements[0]?.id || null);
      };

      const handleSave = async () => {
        setSaving(true);
        try {
          await onSave(layouts);
          playSound("success");
        } finally {
          setSaving(false);
        }
      };

      const canvasMaxWidth =
        activeDevice === "desktop"
          ? "100%"
          : activeDevice === "tablet"
            ? "768px"
            : "390px";

      const inputClass = `w-full rounded-lg border px-3 py-1.5 text-xs focus:outline-none ${
        isDark
          ? "border-white/15 bg-black text-white focus:border-white/50"
          : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
      }`;

      const deviceTabs = [
        { id: "desktop", label: "คอมพิวเตอร์", Icon: IconMonitor },
        { id: "tablet", label: "แท็บเล็ต", Icon: IconTablet },
        { id: "mobile", label: "โทรศัพท์มือถือ", Icon: IconSmartphone },
      ];

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm">
          <div
            className={`animate-modal w-full max-w-[1400px] h-[94vh] rounded-2xl border flex flex-col overflow-hidden shadow-2xl ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            {/* Top Studio Toolbar */}
            <div
              className={`px-4 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark ? "border-white/10 bg-black/60" : "border-zinc-200 bg-zinc-50"
              }`}
            >
              <div>
                <h3 className="text-base sm:text-lg font-semibold">
                  สตูดิโอจัดวางผังข้อมูลส่วนบุคคลแบบอิสระ
                </h3>
                <p className={`text-xs ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  ลากย้ายตำแหน่ง ปรับขนาดจากมุมกรอบ และตั้งค่าแยกอิสระสำหรับคอมพิวเตอร์ แท็บเล็ต และโทรศัพท์มือถือ
                </p>
              </div>

              <div
                className={`inline-flex items-center p-1 rounded-xl border ${
                  isDark ? "border-white/15 bg-zinc-900" : "border-zinc-200 bg-white"
                }`}
              >
                {deviceTabs.map(({ id, label, Icon }) => {
                  const active = activeDevice === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        playSound("toggle");
                        setActiveDevice(id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? isDark
                            ? "bg-white text-black"
                            : "bg-zinc-950 text-white"
                          : isDark
                            ? "text-zinc-400 hover:text-white"
                            : "text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      <Icon size={14} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound("toggle");
                    setShowGrid((g) => !g);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium ${
                    showGrid
                      ? isDark
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-zinc-900 bg-zinc-100 text-zinc-950"
                      : isDark
                        ? "border-white/15 text-zinc-400"
                        : "border-zinc-200 text-zinc-600"
                  }`}
                >
                  <IconGrid size={14} />
                  <span>เส้นตาราง</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSound("toggle");
                    setSnapEnabled((s) => !s);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium ${
                    snapEnabled
                      ? isDark
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-zinc-900 bg-zinc-100 text-zinc-950"
                      : isDark
                        ? "border-white/15 text-zinc-400"
                        : "border-zinc-200 text-zinc-600"
                  }`}
                >
                  จัดแนวอัตโนมัติ
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium disabled:opacity-50 ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  <IconSave size={14} />
                  <span>{saving ? "กำลังบันทึก..." : "บันทึกผังทั้งหมด"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSound("click");
                    onClose();
                  }}
                  aria-label="ปิดสตูดิโอออกแบบ"
                  className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                    isDark
                      ? "border-white/15 hover:bg-white/10 text-zinc-300"
                      : "border-zinc-200 hover:bg-zinc-100 text-zinc-600"
                  }`}
                >
                  <IconX size={18} />
                </button>
              </div>
            </div>

            {/* Workspace Split */}
            <div className="flex-grow min-h-0 grid grid-cols-1 lg:grid-cols-12">
              <aside
                className={`lg:col-span-3 border-b lg:border-b-0 lg:border-r p-4 overflow-y-auto space-y-5 ${
                  isDark ? "border-white/10 bg-zinc-950" : "border-zinc-200 bg-zinc-50/70"
                }`}
              >
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-2.5">
                    เพิ่มองค์ประกอบใหม่
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => addNewElement("heading")}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-200 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      <IconType size={13} />
                      <span>หัวข้อ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addNewElement("text")}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-200 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      <IconPlus size={13} />
                      <span>ข้อความ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addNewElement("image")}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-200 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      <IconImage size={13} />
                      <span>รูปภาพ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addNewElement("stat")}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-200 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      <IconPlus size={13} />
                      <span>กล่องสถิติ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addNewElement("card")}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-200 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      <IconPlus size={13} />
                      <span>กรอบเนื้อหา</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addNewElement("skills")}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-200 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      <IconPlus size={13} />
                      <span>ทักษะ</span>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      รายการองค์ประกอบในอุปกรณ์นี้
                    </span>
                    <span className="text-xs font-mono-tabular opacity-60">
                      {currentLayout.elements.length}
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                    {[...currentLayout.elements]
                      .sort((a, b) => b.zIndex - a.zIndex)
                      .map((el) => {
                        const isSel = el.id === selectedId;
                        return (
                          <div
                            key={el.id}
                            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border text-xs ${
                              isSel
                                ? isDark
                                  ? "border-white bg-white/10 text-white"
                                  : "border-zinc-950 bg-zinc-900 text-white"
                                : isDark
                                  ? "border-white/10 bg-black text-zinc-300"
                                  : "border-zinc-200 bg-white text-zinc-700"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                playSound("click");
                                setSelectedId(el.id);
                              }}
                              className="flex-grow text-left truncate font-medium"
                            >
                              {el.label}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                playSound("toggle");
                                setLayouts((prev) => ({
                                  ...prev,
                                  [activeDevice]: {
                                    ...prev[activeDevice],
                                    elements: prev[activeDevice].elements.map((item) =>
                                      item.id === el.id
                                        ? { ...item, visible: !item.visible }
                                        : item
                                    ),
                                  },
                                }));
                              }}
                              aria-label={`สลับการแสดงผล ${el.label}`}
                              className="p-1 rounded opacity-75 hover:opacity-100"
                            >
                              {el.visible ? <IconEye size={13} /> : <IconEyeOff size={13} />}
                            </button>
                          </div>
                        );
                      })}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-current/10">
                  {activeDevice !== "desktop" && (
                    <button
                      type="button"
                      onClick={handleCopyFromDesktop}
                      className={`w-full px-3 py-2 rounded-lg border text-xs font-medium text-center ${
                        isDark
                          ? "border-white/15 bg-black hover:bg-white/10"
                          : "border-zinc-300 bg-white hover:bg-zinc-100"
                      }`}
                    >
                      คัดลอกผังจากคอมพิวเตอร์มาปรับใช้
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-medium hover:bg-rose-500/20"
                  >
                    <IconRotateCcw size={13} />
                    <span>คืนค่าผังเริ่มต้นทุกอุปกรณ์</span>
                  </button>
                </div>
              </aside>

              {/* Center Interactive Canvas */}
              <div
                className={`lg:col-span-6 p-4 sm:p-6 overflow-auto flex flex-col items-center justify-start ${
                  isDark ? "bg-black" : "bg-zinc-100"
                }`}
              >
                <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                  <span className={isDark ? "text-zinc-400" : "text-zinc-600"}>
                    พื้นที่อุปกรณ์{" "}
                    {activeDevice === "desktop"
                      ? "คอมพิวเตอร์"
                      : activeDevice === "tablet"
                        ? "แท็บเล็ต"
                        : "โทรศัพท์มือถือ"}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <label className={isDark ? "text-zinc-400" : "text-zinc-600"}>
                        ความกว้างกรอบร้อยละ
                      </label>
                      <input
                        type="number"
                        min={40}
                        max={100}
                        step={5}
                        value={currentLayout.canvasWidthPct ?? 100}
                        onChange={(e) => {
                          const wp = Math.max(40, Math.min(100, Number(e.target.value) || 100));
                          setLayouts((prev) => ({
                            ...prev,
                            [activeDevice]: { ...prev[activeDevice], canvasWidthPct: wp },
                          }));
                        }}
                        className={`w-16 rounded-md border px-2 py-1 text-xs font-mono-tabular ${
                          isDark
                            ? "border-white/15 bg-zinc-900 text-white"
                            : "border-zinc-300 bg-white text-zinc-900"
                        }`}
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <label className={isDark ? "text-zinc-400" : "text-zinc-600"}>
                        ความสูงพิกเซล
                      </label>
                      <input
                        type="number"
                        min={220}
                        max={1600}
                        step={10}
                        value={currentLayout.canvasHeight}
                        onChange={(e) => {
                          const h = Math.max(220, Math.min(1600, Number(e.target.value) || 540));
                          setLayouts((prev) => ({
                            ...prev,
                            [activeDevice]: { ...prev[activeDevice], canvasHeight: h },
                          }));
                        }}
                        className={`w-20 rounded-md border px-2 py-1 text-xs font-mono-tabular ${
                          isDark
                            ? "border-white/15 bg-zinc-900 text-white"
                            : "border-zinc-300 bg-white text-zinc-900"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div
                  ref={canvasRef}
                  style={{
                    width: `${Math.max(40, Math.min(100, currentLayout.canvasWidthPct ?? 100))}%`,
                    maxWidth: canvasMaxWidth,
                    height: `${currentLayout.canvasHeight}px`,
                    backgroundImage: showGrid
                      ? isDark
                        ? "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)"
                        : "linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)"
                      : undefined,
                    backgroundSize: showGrid ? "5% 5%" : undefined,
                  }}
                  className={`relative rounded-2xl border shrink-0 select-none ${
                    isDark
                      ? "border-white/15 bg-zinc-950"
                      : "border-zinc-300 bg-white shadow-sm"
                  }`}
                >
                  {currentLayout.elements
                    .filter((el) => el.visible)
                    .sort((a, b) => a.zIndex - b.zIndex)
                    .map((el) => {
                      const isSel = el.id === selectedId;
                      const surfaceClass = getElementSurfaceClass(el.surface, isDark);
                      const padClass =
                        el.type === "image"
                          ? "p-0"
                          : el.surface === "transparent"
                            ? "px-1 py-0.5"
                            : "p-3 sm:p-4";

                      return (
                        <div
                          key={el.id}
                          onPointerDown={(ev) => {
                            ev.stopPropagation();
                            playSound("click");
                            setSelectedId(el.id);
                            interactionRef.current = {
                              mode: "drag",
                              elementId: el.id,
                              startClientX: ev.clientX,
                              startClientY: ev.clientY,
                              startEl: { ...el },
                            };
                          }}
                          style={{
                            left: `${el.x}%`,
                            top: `${el.y}%`,
                            width: `${el.w}%`,
                            height: `${el.h}%`,
                            zIndex: el.zIndex,
                            borderRadius: `${el.radius}px`,
                          }}
                          className={`absolute cursor-move ${surfaceClass} ${padClass} ${
                            isSel
                              ? "ring-2 ring-blue-500 ring-offset-1 ring-offset-transparent"
                              : "hover:ring-1 hover:ring-blue-400/60"
                          }`}
                        >
                          <div className="w-full h-full overflow-hidden pointer-events-none">
                            {renderCanvasElementContent(el, isDark, profile.milestones)}
                          </div>

                          {isSel &&
                            RESIZE_HANDLES.map(({ handle, className }) => (
                              <div
                                key={handle}
                                onPointerDown={(ev) => {
                                  ev.stopPropagation();
                                  interactionRef.current = {
                                    mode: "resize",
                                    elementId: el.id,
                                    handle,
                                    startClientX: ev.clientX,
                                    startClientY: ev.clientY,
                                    startEl: { ...el },
                                  };
                                }}
                                className={`absolute w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow ${className}`}
                              />
                            ))}
                        </div>
                      );
                    })}

                  <div
                    onPointerDown={(ev) => {
                      ev.stopPropagation();
                      interactionRef.current = {
                        mode: "canvas-height",
                        startClientX: ev.clientX,
                        startClientY: ev.clientY,
                        startCanvasHeight: currentLayout.canvasHeight,
                      };
                    }}
                    title="ลากขอบล่างเพื่อปรับความสูงพื้นที่อิสระ"
                    className="absolute inset-x-0 -bottom-2 h-4 cursor-ns-resize flex items-center justify-center group"
                  >
                    <div
                      className={`w-16 h-1.5 rounded-full transition-colors ${
                        isDark
                          ? "bg-white/30 group-hover:bg-blue-400"
                          : "bg-zinc-400/60 group-hover:bg-blue-500"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Right Panel: Selected Element Inspector */}
              <aside
                className={`lg:col-span-3 border-t lg:border-t-0 lg:border-l p-4 overflow-y-auto ${
                  isDark ? "border-white/10 bg-zinc-950" : "border-zinc-200 bg-zinc-50/70"
                }`}
              >
                {!selectedEl ? (
                  <div className="text-xs text-center py-12 opacity-60">
                    คลิกเลือกองค์ประกอบบนพื้นที่จำลองเพื่อปรับแต่งขนาด ตำแหน่ง และเนื้อหา
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2.5 border-b border-current/10">
                      <div className="text-xs font-semibold uppercase tracking-wider">
                        คุณสมบัติองค์ประกอบ
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            playSound("click");
                            setLayouts((prev) => ({
                              ...prev,
                              [activeDevice]: {
                                ...prev[activeDevice],
                                elements: bringForward(
                                  prev[activeDevice].elements,
                                  selectedEl.id
                                ),
                              },
                            }));
                          }}
                          title="นำมาด้านหน้า"
                          aria-label="นำมาด้านหน้า"
                          className="p-1.5 rounded hover:bg-current/10"
                        >
                          <IconArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playSound("click");
                            setLayouts((prev) => ({
                              ...prev,
                              [activeDevice]: {
                                ...prev[activeDevice],
                                elements: sendBackward(
                                  prev[activeDevice].elements,
                                  selectedEl.id
                                ),
                              },
                            }));
                          }}
                          title="ส่งไปด้านหลัง"
                          aria-label="ส่งไปด้านหลัง"
                          className="p-1.5 rounded hover:bg-current/10"
                        >
                          <IconArrowDown size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={duplicateSelected}
                          title="ทำสำเนา"
                          aria-label="ทำสำเนาองค์ประกอบ"
                          className="p-1.5 rounded hover:bg-current/10"
                        >
                          <IconCopy size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={deleteSelected}
                          title="ลบองค์ประกอบ"
                          aria-label="ลบองค์ประกอบ"
                          className="p-1.5 rounded text-rose-500 hover:bg-rose-500/15"
                        >
                          <IconTrash size={13} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1">ชื่อเรียกองค์ประกอบ</label>
                      <input
                        type="text"
                        value={selectedEl.label}
                        onChange={(e) => updateSelected({ label: e.target.value })}
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium mb-1">ตำแหน่งแนวนอน X ร้อยละ</label>
                        <input
                          type="number"
                          step={0.5}
                          value={selectedEl.x}
                          onChange={(e) => updateSelected({ x: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">ตำแหน่งแนวตั้ง Y ร้อยละ</label>
                        <input
                          type="number"
                          step={0.5}
                          value={selectedEl.y}
                          onChange={(e) => updateSelected({ y: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">ความกว้าง W ร้อยละ</label>
                        <input
                          type="number"
                          step={0.5}
                          value={selectedEl.w}
                          onChange={(e) => updateSelected({ w: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">ความสูง H ร้อยละ</label>
                        <input
                          type="number"
                          step={0.5}
                          value={selectedEl.h}
                          onChange={(e) => updateSelected({ h: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {selectedEl.type === "image" ? (
                      <div className="space-y-2">
                        <label className="block text-xs font-medium">ไฟล์รูปภาพหรือลิงก์รูปภาพ</label>
                        <input
                          ref={imageInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => imageInputRef.current?.click()}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium ${
                            isDark
                              ? "border-white/20 bg-white/10 hover:bg-white/15"
                              : "border-zinc-300 bg-white hover:bg-zinc-100"
                          }`}
                        >
                          <IconUpload size={13} />
                          <span>อัปโหลดรูปภาพเป็น WebP</span>
                        </button>
                        <input
                          type="text"
                          value={selectedEl.content}
                          onChange={(e) => updateSelected({ content: e.target.value })}
                          placeholder="วางลิงก์รูปภาพ https://..."
                          className={inputClass}
                        />
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              playSound("click");
                              updateSelected({ imageFit: "cover" });
                            }}
                            className={`py-1.5 rounded-lg border text-xs font-medium ${
                              selectedEl.imageFit !== "contain"
                                ? isDark
                                  ? "bg-white text-black border-white"
                                  : "bg-zinc-950 text-white border-zinc-950"
                                : isDark
                                  ? "border-white/15 text-zinc-400"
                                  : "border-zinc-300 text-zinc-600"
                            }`}
                          >
                            ครอบตัดเต็มกรอบ
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playSound("click");
                              updateSelected({ imageFit: "contain" });
                            }}
                            className={`py-1.5 rounded-lg border text-xs font-medium ${
                              selectedEl.imageFit === "contain"
                                ? isDark
                                  ? "bg-white text-black border-white"
                                  : "bg-zinc-950 text-white border-zinc-950"
                                : isDark
                                  ? "border-white/15 text-zinc-400"
                                  : "border-zinc-300 text-zinc-600"
                            }`}
                          >
                            พอดีสัดส่วนภาพ
                          </button>
                        </div>

                        <div className="pt-2 border-t border-current/10 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium">สัดส่วนกรอบภาพ</span>
                            <button
                              type="button"
                              onClick={() => {
                                playSound("click");
                                updateSelected({
                                  imageScale: 1,
                                  imagePosX: 50,
                                  imagePosY: 50,
                                });
                              }}
                              className="text-xs text-blue-500 hover:underline"
                            >
                              รีเซ็ตมุมภาพ
                            </button>
                          </div>
                          <div className="grid grid-cols-4 gap-1.5">
                            {[
                              { label: "1:1", ratio: 1 },
                              { label: "4:3", ratio: 4 / 3 },
                              { label: "16:9", ratio: 16 / 9 },
                              { label: "3:4", ratio: 3 / 4 },
                            ].map((preset) => (
                              <button
                                key={preset.label}
                                type="button"
                                onClick={() => {
                                  playSound("click");
                                  const wPx =
                                    canvasRef.current?.clientWidth ||
                                    (activeDevice === "mobile"
                                      ? 390
                                      : activeDevice === "tablet"
                                        ? 768
                                        : 1000);
                                  const updated = applyAspectRatioPreset(
                                    selectedEl,
                                    preset.ratio,
                                    wPx,
                                    currentLayout.canvasHeight
                                  );
                                  updateSelected({ w: updated.w, h: updated.h });
                                }}
                                className={`py-1 rounded-md border text-xs font-mono-tabular ${
                                  isDark
                                    ? "border-white/15 hover:bg-white/10"
                                    : "border-zinc-300 bg-white hover:bg-zinc-100"
                                }`}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>

                          {(() => {
                            const crop = clampImageCrop(
                              selectedEl.imageScale,
                              selectedEl.imagePosX,
                              selectedEl.imagePosY
                            );
                            return (
                              <div className="space-y-2">
                                <div>
                                  <label className="block text-xs mb-1">
                                    ซูมครอบตัดภาพ {crop.imageScale.toFixed(2)} เท่า
                                  </label>
                                  <input
                                    type="range"
                                    min={1}
                                    max={3}
                                    step={0.05}
                                    value={crop.imageScale}
                                    onChange={(e) =>
                                      updateSelected({
                                        imageScale: Number(e.target.value),
                                      })
                                    }
                                    className="w-full"
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-xs mb-1">
                                      จุดกึ่งกลางแนวนอน {crop.imagePosX}%
                                    </label>
                                    <input
                                      type="range"
                                      min={0}
                                      max={100}
                                      step={1}
                                      value={crop.imagePosX}
                                      onChange={(e) =>
                                        updateSelected({
                                          imagePosX: Number(e.target.value),
                                        })
                                      }
                                      className="w-full"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs mb-1">
                                      จุดกึ่งกลางแนวตั้ง {crop.imagePosY}%
                                    </label>
                                    <input
                                      type="range"
                                      min={0}
                                      max={100}
                                      step={1}
                                      value={crop.imagePosY}
                                      onChange={(e) =>
                                        updateSelected({
                                          imagePosY: Number(e.target.value),
                                        })
                                      }
                                      className="w-full"
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <label className="block text-xs font-medium mb-1">ข้อความหลัก</label>
                          <textarea
                            rows={3}
                            value={selectedEl.content}
                            onChange={(e) => updateSelected({ content: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        {(selectedEl.type === "stat" ||
                          selectedEl.type === "card" ||
                          selectedEl.type === "skills") && (
                          <div>
                            <label className="block text-xs font-medium mb-1">ข้อความประกอบเพิ่มเติม</label>
                            <input
                              type="text"
                              value={selectedEl.subContent || ""}
                              onChange={(e) =>
                                updateSelected({ subContent: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        )}
                      </>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium mb-1">
                          ขนาดอักษร {selectedEl.fontSize} พิกเซล
                        </label>
                        <input
                          type="range"
                          min={11}
                          max={48}
                          value={selectedEl.fontSize}
                          onChange={(e) =>
                            updateSelected({ fontSize: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">
                          ความโค้งมุม {selectedEl.radius} พิกเซล
                        </label>
                        <input
                          type="range"
                          min={0}
                          max={selectedEl.type === "image" ? 200 : 32}
                          value={selectedEl.radius}
                          onChange={(e) =>
                            updateSelected({ radius: Number(e.target.value) })
                          }
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">การจัดแนวข้อความ</label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: "left", label: "ซ้าย" },
                          { id: "center", label: "กึ่งกลาง" },
                          { id: "right", label: "ขวา" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              playSound("click");
                              updateSelected({ textAlign: opt.id });
                            }}
                            className={`py-1.5 rounded-lg border text-xs font-medium ${
                              selectedEl.textAlign === opt.id
                                ? isDark
                                  ? "bg-white text-black border-white"
                                  : "bg-zinc-950 text-white border-zinc-950"
                                : isDark
                                  ? "border-white/15 text-zinc-400"
                                  : "border-zinc-300 text-zinc-600"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">รูปแบบพื้นหลังกรอบ</label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: "transparent", label: "โปร่งใส" },
                          { id: "card", label: "กรอบมาตรฐาน" },
                          { id: "elevated", label: "กรอบมีเงา" },
                          { id: "accent", label: "กรอบเน้นเด่น" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              playSound("click");
                              updateSelected({ surface: opt.id });
                            }}
                            className={`py-1.5 rounded-lg border text-xs font-medium ${
                              selectedEl.surface === opt.id
                                ? isDark
                                  ? "bg-white text-black border-white"
                                  : "bg-zinc-950 text-white border-zinc-950"
                                : isDark
                                  ? "border-white/15 text-zinc-400"
                                  : "border-zinc-300 text-zinc-600"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      );
    }

    // ==================== SECTION 2: STORIES / BLOG ====================
    function StorySection({
      isDark,
      stories,
      commentsByStory,
      likedStoryIds,
      isAdmin,
      onOpenStory,
      onLikeStory,
      onShareStory,
      onAddComment,
      onSaveStory,
      onDeleteStory,
      onError,
    }) {
      const [query, setQuery] = useState("");
      const [selectedCategory, setSelectedCategory] = useState("all");
      const [selectedTag, setSelectedTag] = useState("all");
      const [readingStory, setReadingStory] = useState(null);
      const [formOpen, setFormOpen] = useState(false);
      const [editingStory, setEditingStory] = useState(null);

      const categories = useMemo(
        () => [...new Set(stories.map((s) => s.category).filter(Boolean))],
        [stories]
      );

      const tags = useMemo(() => {
        const allTags = stories.flatMap((s) => s.tags || []).filter(Boolean);
        return [...new Set(allTags)];
      }, [stories]);

      const filtered = useMemo(
        () =>
          filterStories(stories, {
            query,
            category: selectedCategory,
            tag: selectedTag,
          }),
        [stories, query, selectedCategory, selectedTag]
      );

      const activeReadingStory = readingStory
        ? stories.find((s) => s.id === readingStory.id) || readingStory
        : null;

      return (
        <section
          id="stories-section"
          className={`border-t transition-colors duration-300 ${
            isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-white"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-20 md:px-12 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div
                  className={`text-xs uppercase tracking-widest mb-2 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  02 / พื้นที่เล่าเรื่องและบทความ
                </div>
                <h2 className="text-2xl sm:text-4xl font-medium tracking-tight">
                  บันทึกความคิด บทวิจารณ์ และองค์ความรู้
                </h2>
                <p
                  className={`text-sm sm:text-base mt-2 max-w-2xl leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  รวบรวมบทความเชิงลึก บันทึกประสบการณ์จากการทำงาน และแนวคิดการพัฒนาระบบสารสนเทศพร้อมระยะเวลาอ่านโดยประมาณ
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <IconSearch
                    size={16}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      isDark ? "text-zinc-500" : "text-zinc-400"
                    }`}
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ค้นหาชื่อเรื่องหรือเนื้อหา..."
                    className={`w-full sm:w-64 rounded-lg border pl-10 pr-4 py-2.5 text-sm focus:outline-none ${
                      isDark
                        ? "border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500 focus:border-white/40"
                        : "border-zinc-200 bg-zinc-50 text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900"
                    }`}
                  />
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      playSound("open");
                      setEditingStory(null);
                      setFormOpen(true);
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-transform hover:scale-[1.02] ${
                      isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                    }`}
                  >
                    <IconPlus size={16} />
                    <span>เขียนบทความใหม่</span>
                  </button>
                )}
              </div>
            </div>

            {categories.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <button
                  type="button"
                  onClick={() => {
                    playSound("toggle");
                    setSelectedCategory("all");
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    selectedCategory === "all"
                      ? isDark
                        ? "bg-white text-black border-white"
                        : "bg-zinc-950 text-white border-zinc-950"
                      : isDark
                        ? "border-white/15 text-zinc-400 hover:text-white"
                        : "border-zinc-200 text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  ทุกหมวดหมู่
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playSound("toggle");
                      setSelectedCategory(cat);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                      selectedCategory === cat
                        ? isDark
                          ? "bg-white text-black border-white"
                          : "bg-zinc-950 text-white border-zinc-950"
                        : isDark
                          ? "border-white/15 text-zinc-400 hover:text-white"
                          : "border-zinc-200 text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 mb-8 text-xs">
                <span className={isDark ? "text-zinc-500" : "text-zinc-400"}>
                  กรองตามคำสำคัญ
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playSound("click");
                    setSelectedTag("all");
                  }}
                  className={`hover:underline ${
                    selectedTag === "all"
                      ? "font-semibold underline"
                      : isDark
                        ? "text-zinc-400"
                        : "text-zinc-600"
                  }`}
                >
                  ทั้งหมด
                </button>
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setSelectedTag(tag);
                    }}
                    className={`hover:underline ${
                      selectedTag === tag
                        ? "font-semibold underline"
                        : isDark
                          ? "text-zinc-400"
                          : "text-zinc-600"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {filtered.length === 0 ? (
              <div
                className={`rounded-2xl border p-12 text-center ${
                  isDark
                    ? "border-white/10 bg-zinc-950/60 text-zinc-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
              >
                {stories.length === 0
                  ? "ยังไม่มีบทความที่บันทึกไว้ กดปุ่มเขียนบทความใหม่ด้านบนเพื่อเพิ่มข้อมูล"
                  : "ไม่พบบทความที่ตรงกับเงื่อนไขการค้นหาในขณะนี้"}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((story) => {
                  const mins = estimateReadingMinutes(story.content);
                  const isLiked = likedStoryIds.includes(story.id);
                  const commentCount = (commentsByStory[story.id] || []).length;

                  return (
                    <article
                      key={story.id}
                      className={`rounded-2xl border overflow-hidden flex flex-col transition-all ${
                        isDark
                          ? "border-white/10 bg-zinc-950 hover:border-white/25"
                          : "border-zinc-200 bg-white hover:border-zinc-400 shadow-sm"
                      }`}
                    >
                      {story.coverImage && (
                        <button
                          type="button"
                          onClick={() => {
                            playSound("open");
                            setReadingStory(story);
                            onOpenStory(story);
                          }}
                          className="block text-left w-full overflow-hidden aspect-[16/10] bg-zinc-900"
                        >
                          <img
                            src={story.coverImage}
                            alt={story.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                          />
                        </button>
                      )}

                      <div className="p-6 flex flex-col flex-grow">
                        {(story.category || story.createdAt || story.content) && (
                          <div
                            className={`text-xs mb-2.5 flex flex-wrap items-center gap-1.5 ${
                              isDark ? "text-zinc-400" : "text-zinc-500"
                            }`}
                          >
                            {[
                              story.category,
                              story.createdAt ? formatFormalThaiDate(story.createdAt) : "",
                              story.content?.trim() ? `อ่าน ${mins} นาที` : "",
                            ]
                              .filter(Boolean)
                              .map((part, idx, arr) => (
                                <React.Fragment key={idx}>
                                  <span>{part}</span>
                                  {idx < arr.length - 1 && <span aria-hidden="true">·</span>}
                                </React.Fragment>
                              ))}
                          </div>
                        )}

                        {story.title && (
                          <button
                            type="button"
                            onClick={() => {
                              playSound("open");
                              setReadingStory(story);
                              onOpenStory(story);
                            }}
                            className="text-left"
                          >
                            <h3 className="text-lg font-medium tracking-tight leading-snug mb-2.5 hover:underline">
                              {story.title}
                            </h3>
                          </button>
                        )}

                        {story.content && (
                          <p
                            className={`text-sm leading-relaxed line-clamp-3 mb-4 flex-grow ${
                              isDark ? "text-zinc-400" : "text-zinc-600"
                            }`}
                          >
                            {story.content}
                          </p>
                        )}

                        {(story.tags || []).length > 0 && (
                          <div
                            className={`text-xs mb-4 truncate ${
                              isDark ? "text-zinc-500" : "text-zinc-400"
                            }`}
                          >
                            {(story.tags || []).join(" · ")}
                          </div>
                        )}

                        <div
                          className={`pt-4 border-t flex items-center justify-between gap-2 ${
                            isDark ? "border-white/10" : "border-zinc-200"
                          }`}
                        >
                          <div className="flex items-center gap-3 text-xs">
                            <button
                              type="button"
                              onClick={() => {
                                playSound("toggle");
                                onLikeStory(story);
                              }}
                              className={`inline-flex items-center gap-1.5 py-1 px-2 rounded-md transition-colors ${
                                isLiked
                                  ? "text-rose-500 font-medium"
                                  : isDark
                                    ? "text-zinc-400 hover:text-white"
                                    : "text-zinc-600 hover:text-zinc-950"
                              }`}
                            >
                              <IconHeart size={14} filled={isLiked} />
                              <span className="font-mono-tabular">{story.likes}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                playSound("open");
                                setReadingStory(story);
                                onOpenStory(story);
                              }}
                              className={`inline-flex items-center gap-1.5 py-1 px-2 rounded-md ${
                                isDark
                                  ? "text-zinc-400 hover:text-white"
                                  : "text-zinc-600 hover:text-zinc-950"
                              }`}
                            >
                              <IconMessageSquare size={14} />
                              <span className="font-mono-tabular">{commentCount}</span>
                            </button>

                            <span
                              className={`font-mono-tabular ${
                                isDark ? "text-zinc-500" : "text-zinc-400"
                              }`}
                            >
                              เข้าชม {story.views}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                playSound("click");
                                onShareStory(story);
                              }}
                              aria-label={`คัดลอกลิงก์บทความ ${story.title}`}
                              className={`p-1.5 rounded-lg border text-xs ${
                                isDark
                                  ? "border-white/15 text-zinc-300 hover:bg-white/10"
                                  : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                              }`}
                            >
                              <IconShare2 size={13} />
                            </button>

                            {isAdmin && !story.isLocalSeed && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playSound("open");
                                    setEditingStory(story);
                                    setFormOpen(true);
                                  }}
                                  aria-label={`แก้ไขบทความ ${story.title}`}
                                  className={`p-1.5 rounded-lg border text-xs ${
                                    isDark
                                      ? "border-white/15 text-zinc-300 hover:bg-white/10"
                                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                                  }`}
                                >
                                  <IconPencil size={13} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playSound("delete");
                                    onDeleteStory(story);
                                  }}
                                  aria-label={`ลบบทความ ${story.title}`}
                                  className="p-1.5 rounded-lg border border-rose-500/30 text-rose-500 hover:bg-rose-500/15"
                                >
                                  <IconTrash size={13} />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {activeReadingStory && (
            <StoryReaderModal
              isDark={isDark}
              story={activeReadingStory}
              comments={commentsByStory[activeReadingStory.id] || []}
              isLiked={likedStoryIds.includes(activeReadingStory.id)}
              onClose={() => {
                playSound("click");
                setReadingStory(null);
              }}
              onLike={() => {
                playSound("toggle");
                onLikeStory(activeReadingStory);
              }}
              onShare={() => {
                playSound("click");
                onShareStory(activeReadingStory);
              }}
              onAddComment={onAddComment}
            />
          )}

          {formOpen && (
            <StoryFormModal
              isDark={isDark}
              editingStory={editingStory}
              onClose={() => {
                playSound("click");
                setFormOpen(false);
                setEditingStory(null);
              }}
              onSave={async (payload, editId) => {
                const ok = await onSaveStory(payload, editId);
                if (ok) {
                  setFormOpen(false);
                  setEditingStory(null);
                }
                return ok;
              }}
              onError={onError}
            />
          )}
        </section>
      );
    }

    function StoryReaderModal({
      isDark,
      story,
      comments,
      isLiked,
      onClose,
      onLike,
      onShare,
      onAddComment,
    }) {
      const [author, setAuthor] = useState("");
      const [message, setMessage] = useState("");
      const [submitting, setSubmitting] = useState(false);

      const mins = estimateReadingMinutes(story.content);

      const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!author.trim() && !message.trim()) return;
        setSubmitting(true);
        try {
          await onAddComment(
            story.id,
            author.trim() || "ผู้เยี่ยมชม",
            message.trim()
          );
          playSound("success");
          setMessage("");
        } finally {
          setSubmitting(false);
        }
      };

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div
            className={`animate-modal w-full max-w-3xl rounded-2xl border shadow-2xl my-6 max-h-[92vh] overflow-y-auto ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div
              className={`sticky top-0 z-10 px-6 py-4 border-b flex items-center justify-between backdrop-blur-md ${
                isDark
                  ? "border-white/10 bg-zinc-950/90"
                  : "border-zinc-200 bg-white/90"
              }`}
            >
              <div
                className={`text-xs flex flex-wrap items-center gap-1.5 ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                {[
                  story.category,
                  story.createdAt ? formatFormalThaiDate(story.createdAt) : "",
                  story.content?.trim() ? `อ่าน ${mins} นาที` : "",
                ]
                  .filter(Boolean)
                  .map((part, idx, arr) => (
                    <React.Fragment key={idx}>
                      <span>{part}</span>
                      {idx < arr.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างอ่านบทความ"
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  isDark
                    ? "hover:bg-white/10 text-zinc-300"
                    : "hover:bg-zinc-100 text-zinc-600"
                }`}
              >
                <IconX size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-10 max-w-2xl mx-auto">
              {story.title && (
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug mb-6">
                  {story.title}
                </h2>
              )}

              {story.coverImage && (
                <img
                  src={story.coverImage}
                  alt={story.title || "ภาพประกอบบทความ"}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full rounded-xl object-cover aspect-[16/9] mb-8 border border-current/10"
                />
              )}

              {story.content && (
                <div
                  className={`text-base sm:text-[17px] leading-[1.85] whitespace-pre-line mb-10 ${
                    isDark ? "text-zinc-200" : "text-zinc-800"
                  }`}
                >
                  {story.content}
                </div>
              )}

              {(story.tags || []).length > 0 && (
                <div
                  className={`text-xs pb-6 mb-6 border-b ${
                    isDark
                      ? "border-white/10 text-zinc-400"
                      : "border-zinc-200 text-zinc-500"
                  }`}
                >
                  คำสำคัญ {(story.tags || []).join(" · ")}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-current/10">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onLike}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                      isLiked
                        ? "border-rose-500 bg-rose-500/15 text-rose-500"
                        : isDark
                          ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                          : "border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100"
                    }`}
                  >
                    <IconHeart size={16} filled={isLiked} />
                    <span>ชื่นชอบบทความ</span>
                    <span className="font-mono-tabular">{story.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onShare}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium ${
                      isDark
                        ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                        : "border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100"
                    }`}
                  >
                    <IconShare2 size={16} />
                    <span>คัดลอกลิงก์</span>
                  </button>
                </div>

                <div
                  className={`text-xs font-mono-tabular ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  ยอดการอ่าน {story.views} ครั้ง
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold mb-4">
                  ความคิดเห็นต่อบทความ จำนวน {comments.length} รายการ
                </h3>

                <form onSubmit={handleCommentSubmit} className="space-y-3 mb-6">
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="ระบุชื่อผู้แสดงความคิดเห็น"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                      isDark
                        ? "border-white/15 bg-black text-white focus:border-white/40"
                        : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
                    }`}
                  />
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="พิมพ์ข้อคิดเห็นหรือคำถามเพิ่มเติม"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                      isDark
                        ? "border-white/15 bg-black text-white focus:border-white/40"
                        : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-5 py-2.5 rounded-xl text-sm font-medium disabled:opacity-50 ${
                      isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                    }`}
                  >
                    {submitting ? "กำลังบันทึกความคิดเห็น..." : "ส่งความคิดเห็น"}
                  </button>
                </form>

                <div className="space-y-3">
                  {comments.length === 0 ? (
                    <p
                      className={`text-sm py-4 ${
                        isDark ? "text-zinc-500" : "text-zinc-400"
                      }`}
                    >
                      ยังไม่มีความคิดเห็นในบทความนี้
                    </p>
                  ) : (
                    comments.map((c) => (
                      <div
                        key={c.id}
                        className={`rounded-xl border p-4 ${
                          isDark
                            ? "border-white/10 bg-black"
                            : "border-zinc-200 bg-zinc-50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-sm font-medium">{c.author}</span>
                          <span
                            className={`text-xs ${
                              isDark ? "text-zinc-500" : "text-zinc-400"
                            }`}
                          >
                            {formatFormalThaiDate(c.createdAt)}
                          </span>
                        </div>
                        <p
                          className={`text-sm leading-relaxed ${
                            isDark ? "text-zinc-300" : "text-zinc-700"
                          }`}
                        >
                          {c.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    function StoryFormModal({ isDark, editingStory, onClose, onSave, onError }) {
      const fileRef = useRef(null);
      const [title, setTitle] = useState(editingStory?.title || "");
      const [slug, setSlug] = useState(editingStory?.slug || "");
      const [category, setCategory] = useState(editingStory?.category || "");
      const [tagsText, setTagsText] = useState(
        editingStory ? (editingStory.tags || []).join(", ") : ""
      );
      const [createdAt, setCreatedAt] = useState(editingStory?.createdAt || "");
      const [coverImage, setCoverImage] = useState(editingStory?.coverImage || "");
      const [content, setContent] = useState(editingStory?.content || "");
      const [saving, setSaving] = useState(false);

      const handleCoverUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 720);
          playSound("success");
          setCoverImage(dataUrl);
        } catch (err) {
          onError(err?.message || "ไม่สามารถอัปโหลดรูปหน้าปกได้");
        } finally {
          e.target.value = "";
        }
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() && !content.trim() && !coverImage.trim()) {
          onError("กรุณากรอกข้อความหรืออัปโหลดรูปภาพอย่างน้อย 1 รายการ");
          return;
        }
        setSaving(true);
        try {
          const tags = tagsText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
          const computedYear = createdAt ? extractBuddhistYear(createdAt) : "";
          const ok = await onSave(
            {
              title: title.trim(),
              slug: slug.trim() || (title.trim() ? generateSlug(title) : `story-${Date.now()}`),
              category: category.trim(),
              tags,
              createdAt,
              buddhistYear: computedYear,
              coverImage: coverImage.trim(),
              content: content.trim(),
            },
            editingStory?.id
          );
          if (ok) {
            playSound("success");
          }
        } finally {
          setSaving(false);
        }
      };

      const inputClass = `w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none ${
        isDark
          ? "border-white/15 bg-black text-white focus:border-white/50"
          : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
      }`;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div
            className={`animate-modal w-full max-w-2xl rounded-2xl border p-6 sm:p-7 shadow-2xl my-8 max-h-[90vh] overflow-y-auto ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-current/10">
              <h3 className="text-lg font-semibold">
                {editingStory ? "แก้ไขบทความและเรื่องเล่า" : "สร้างบทความและเรื่องเล่าใหม่"}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างบทความ"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-current/10"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">ชื่อบทความ</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!editingStory) setSlug(generateSlug(e.target.value));
                  }}
                  placeholder="ระบุหัวข้อเรื่องเล่า"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">รหัสลิงก์บทความ</label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="story-slug"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">หมวดหมู่</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="เช่น สถาปัตยกรรมระบบ"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">วันที่เผยแพร่</label>
                  <input
                    type="date"
                    value={createdAt}
                    onChange={(e) => setCreatedAt(e.target.value)}
                    className={`${inputClass} min-w-0 max-w-full appearance-none`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">
                    คำสำคัญ คั่นด้วยเครื่องหมายจุลภาค
                  </label>
                  <input
                    type="text"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="เช่น การออกแบบเว็บ, ฐานข้อมูล, บันทึกการเรียนรู้"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
              </div>

              <div
                className={`rounded-xl border p-3.5 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <label className="block text-xs font-medium mb-2">
                  รูปหน้าปกบทความ บีบอัดอัตโนมัติ
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
                {coverImage && (
                  <img
                    src={coverImage}
                    alt="ตัวอย่างรูปหน้าปกบทความ"
                    className="w-full max-h-48 object-cover rounded-lg border border-current/15 mb-3"
                  />
                )}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      fileRef.current?.click();
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                      isDark
                        ? "border-white/20 bg-white/10 text-white"
                        : "border-zinc-300 bg-white text-zinc-900"
                    }`}
                  >
                    <IconUpload size={13} />
                    <span>อัปโหลดภาพจากเครื่อง</span>
                  </button>
                  {coverImage && (
                    <button
                      type="button"
                      onClick={() => setCoverImage("")}
                      className="text-xs text-rose-500 hover:underline"
                    >
                      ลบรูปภาพ
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="หรือวางลิงก์รูปภาพหน้าปก"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">เนื้อหาบทความ</label>
                <textarea
                  rows={8}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="เขียนเนื้อหาเรื่องเล่าหรือบันทึกความคิดอย่างละเอียด"
                  className={inputClass}
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                    isDark
                      ? "border-white/15 text-zinc-300 hover:bg-white/10"
                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium disabled:opacity-50 ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  {saving ? "กำลังบันทึก..." : "เผยแพร่บทความ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ==================== SECTION 3: ACTIVITIES & EVENTS TIMELINE ====================
    function ActivitySection({
      isDark,
      activities,
      isAdmin,
      onSaveActivity,
      onDeleteActivity,
      onError,
    }) {
      const [query, setQuery] = useState("");
      const [selectedCategory, setSelectedCategory] = useState("all");
      const [selectedYear, setSelectedYear] = useState("all");
      const [viewMode, setViewMode] = useState("timeline");
      const [formOpen, setFormOpen] = useState(false);
      const [editingActivity, setEditingActivity] = useState(null);

      const categories = useMemo(
        () => [...new Set(activities.map((a) => a.category).filter(Boolean))],
        [activities]
      );

      const years = useMemo(
        () =>
          [...new Set(activities.map((a) => a.buddhistYear).filter(Boolean))].sort(
            (a, b) => Number(b) - Number(a)
          ),
        [activities]
      );

      const filtered = useMemo(
        () =>
          filterActivities(activities, {
            query,
            category: selectedCategory,
            year: selectedYear,
          }),
        [activities, query, selectedCategory, selectedYear]
      );

      return (
        <section
          id="activities-section"
          className={`border-t transition-colors duration-300 ${
            isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50/70"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-20 md:px-12 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div
                  className={`text-xs uppercase tracking-widest mb-2 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  03 / คลังกิจกรรมและเหตุการณ์
                </div>
                <h2 className="text-2xl sm:text-4xl font-medium tracking-tight">
                  บันทึกเหตุการณ์ บทบาทหน้าที่ และสิ่งที่ได้เรียนรู้
                </h2>
                <p
                  className={`text-sm sm:text-base mt-2 max-w-2xl leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  จัดเก็บประวัติการเข้าร่วมโครงการ งานอาสา ค่ายวิชาการ และการศึกษาดูงาน จำแนกตามประเภทและปีพุทธศักราช
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-grow sm:flex-grow-0">
                  <IconSearch
                    size={16}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      isDark ? "text-zinc-500" : "text-zinc-400"
                    }`}
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ค้นหากิจกรรมหรือสถานที่..."
                    className={`w-full sm:w-60 rounded-lg border pl-10 pr-4 py-2.5 text-sm focus:outline-none ${
                      isDark
                        ? "border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500 focus:border-white/40"
                        : "border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900"
                    }`}
                  />
                </div>

                <div
                  className={`inline-flex items-center p-1 rounded-lg border ${
                    isDark
                      ? "border-white/15 bg-zinc-950"
                      : "border-zinc-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playSound("toggle");
                      setViewMode("timeline");
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                      viewMode === "timeline"
                        ? isDark
                          ? "bg-white text-black"
                          : "bg-zinc-950 text-white"
                        : isDark
                          ? "text-zinc-400"
                          : "text-zinc-600"
                    }`}
                  >
                    มุมมองไทม์ไลน์
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound("toggle");
                      setViewMode("cards");
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                      viewMode === "cards"
                        ? isDark
                          ? "bg-white text-black"
                          : "bg-zinc-950 text-white"
                        : isDark
                          ? "text-zinc-400"
                          : "text-zinc-600"
                    }`}
                  >
                    มุมมองตารางบัตร
                  </button>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      playSound("open");
                      setEditingActivity(null);
                      setFormOpen(true);
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-transform hover:scale-[1.02] ${
                      isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                    }`}
                  >
                    <IconPlus size={16} />
                    <span>เพิ่มกิจกรรม</span>
                  </button>
                )}
              </div>
            </div>

            {activities.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("toggle");
                      setSelectedCategory("all");
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap ${
                      selectedCategory === "all"
                        ? isDark
                          ? "bg-white text-black border-white"
                          : "bg-zinc-950 text-white border-zinc-950"
                        : isDark
                          ? "border-white/15 text-zinc-400 hover:text-white"
                          : "border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    ทุกประเภทกิจกรรม
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        playSound("toggle");
                        setSelectedCategory(cat);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap ${
                        selectedCategory === cat
                          ? isDark
                            ? "bg-white text-black border-white"
                            : "bg-zinc-950 text-white border-zinc-950"
                          : isDark
                            ? "border-white/15 text-zinc-400 hover:text-white"
                            : "border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {years.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs ${
                        isDark ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      ปีพุทธศักราช
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playSound("toggle");
                        setSelectedYear("all");
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border font-mono-tabular whitespace-nowrap ${
                        selectedYear === "all"
                          ? isDark
                            ? "bg-white text-black border-white"
                            : "bg-zinc-950 text-white border-zinc-950"
                          : isDark
                            ? "border-white/15 text-zinc-400"
                            : "border-zinc-200 bg-white text-zinc-600"
                      }`}
                    >
                      ทุกปี
                    </button>
                    {years.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => {
                          playSound("toggle");
                          setSelectedYear(yr);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border font-mono-tabular whitespace-nowrap ${
                          selectedYear === yr
                            ? isDark
                              ? "bg-white text-black border-white"
                              : "bg-zinc-950 text-white border-zinc-950"
                            : isDark
                              ? "border-white/15 text-zinc-400"
                              : "border-zinc-200 bg-white text-zinc-600"
                        }`}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {filtered.length === 0 ? (
              <div
                className={`rounded-2xl border p-12 text-center ${
                  isDark
                    ? "border-white/10 bg-zinc-950/60 text-zinc-400"
                    : "border-zinc-200 bg-white text-zinc-500"
                }`}
              >
                {activities.length === 0
                  ? "ยังไม่มีข้อมูลกิจกรรมที่บันทึกไว้ กดปุ่มเพิ่มกิจกรรมด้านบนเพื่อเริ่มต้นบันทึก"
                  : "ไม่พบข้อมูลกิจกรรมตามตัวกรองที่เลือก"}
              </div>
            ) : viewMode === "timeline" ? (
              <div className="space-y-6">
                {filtered.map((act) => (
                  <div
                    key={act.id}
                    className={`rounded-2xl border p-6 sm:p-8 transition-all ${
                      isDark
                        ? "border-white/10 bg-zinc-950"
                        : "border-zinc-200 bg-white shadow-sm"
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-3 space-y-2">
                        {act.buddhistYear && (
                          <div className="text-xs font-mono-tabular font-semibold tracking-wider uppercase opacity-75">
                            พ.ศ. {act.buddhistYear}
                          </div>
                        )}
                        {act.eventDate && (
                          <div
                            className={`text-xs flex items-center gap-1.5 ${
                              isDark ? "text-zinc-400" : "text-zinc-600"
                            }`}
                          >
                            <IconCalendar size={13} />
                            <span>{formatFormalThaiDate(act.eventDate)}</span>
                          </div>
                        )}
                        {act.location && (
                          <div
                            className={`text-xs flex items-center gap-1.5 ${
                              isDark ? "text-zinc-400" : "text-zinc-600"
                            }`}
                          >
                            <IconMapPin size={13} />
                            <span>{act.location}</span>
                          </div>
                        )}
                        {(act.category || act.isFeatured) && (
                          <div
                            className={`text-xs pt-1 ${
                              isDark ? "text-zinc-400" : "text-zinc-500"
                            }`}
                          >
                            {[act.category, act.isFeatured ? "กิจกรรมเด่น" : ""]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-6 space-y-3">
                        {act.title && (
                          <h3 className="text-xl font-medium tracking-tight">
                            {act.title}
                          </h3>
                        )}
                        {act.role && (
                          <div
                            className={`text-sm font-medium ${
                              isDark ? "text-zinc-300" : "text-zinc-800"
                            }`}
                          >
                            บทบาทหน้าที่ {act.role}
                          </div>
                        )}
                        {act.summary && (
                          <p
                            className={`text-sm leading-relaxed ${
                              isDark ? "text-zinc-400" : "text-zinc-600"
                            }`}
                          >
                            {act.summary}
                          </p>
                        )}
                        {act.lessonsLearned && (
                          <div
                            className={`pt-3 border-t text-sm leading-relaxed ${
                              isDark
                                ? "border-white/10 text-zinc-300"
                                : "border-zinc-200 text-zinc-700"
                            }`}
                          >
                            <span className="font-medium">สิ่งที่ได้เรียนรู้ </span>
                            <span>{act.lessonsLearned}</span>
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-3 flex flex-col gap-3">
                        {act.galleryImages && act.galleryImages[0] && (
                          <img
                            src={act.galleryImages[0]}
                            alt={act.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[16/10] object-cover rounded-xl border border-current/10"
                          />
                        )}
                        {isAdmin && !act.isLocalSeed && (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                playSound("open");
                                setEditingActivity(act);
                                setFormOpen(true);
                              }}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                                isDark
                                  ? "border-white/15 bg-white/5 hover:bg-white/10"
                                  : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100"
                              }`}
                            >
                              <IconPencil size={12} />
                              <span>แก้ไข</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                playSound("delete");
                                onDeleteActivity(act);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-500 text-xs font-medium hover:bg-rose-500/15"
                            >
                              <IconTrash size={12} />
                              <span>ลบ</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((act) => (
                  <div
                    key={act.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col ${
                      isDark
                        ? "border-white/10 bg-zinc-950"
                        : "border-zinc-200 bg-white shadow-sm"
                    }`}
                  >
                    {act.galleryImages && act.galleryImages[0] && (
                      <img
                        src={act.galleryImages[0]}
                        alt={act.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/9] object-cover"
                      />
                    )}
                    <div className="p-6 flex flex-col flex-grow">
                      {(act.category || act.eventDate || act.location) && (
                        <div
                          className={`text-xs mb-2 flex flex-wrap items-center gap-1.5 ${
                            isDark ? "text-zinc-400" : "text-zinc-500"
                          }`}
                        >
                          {[
                            act.category,
                            act.eventDate ? formatFormalThaiDate(act.eventDate) : "",
                            act.location,
                          ]
                            .filter(Boolean)
                            .map((part, idx, arr) => (
                              <React.Fragment key={idx}>
                                <span>{part}</span>
                                {idx < arr.length - 1 && <span aria-hidden="true">·</span>}
                              </React.Fragment>
                            ))}
                        </div>
                      )}
                      {act.title && (
                        <h3 className="text-lg font-medium mb-2">{act.title}</h3>
                      )}
                      {act.role && (
                        <div
                          className={`text-xs font-medium mb-3 ${
                            isDark ? "text-zinc-300" : "text-zinc-700"
                          }`}
                        >
                          บทบาทหน้าที่ {act.role}
                        </div>
                      )}
                      {act.summary && (
                        <p
                          className={`text-sm leading-relaxed mb-4 flex-grow ${
                            isDark ? "text-zinc-400" : "text-zinc-600"
                          }`}
                        >
                          {act.summary}
                        </p>
                      )}
                      {act.lessonsLearned && (
                        <div
                          className={`pt-3 border-t text-xs leading-relaxed ${
                            isDark
                              ? "border-white/10 text-zinc-400"
                              : "border-zinc-200 text-zinc-600"
                          }`}
                        >
                          สิ่งที่ได้เรียนรู้ {act.lessonsLearned}
                        </div>
                      )}
                      {isAdmin && !act.isLocalSeed && (
                        <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-current/10">
                          <button
                            type="button"
                            onClick={() => {
                              playSound("open");
                              setEditingActivity(act);
                              setFormOpen(true);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                              isDark
                                ? "border-white/15 bg-white/5 hover:bg-white/10"
                                : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100"
                            }`}
                          >
                            <IconPencil size={12} />
                            <span>แก้ไข</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playSound("delete");
                              onDeleteActivity(act);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-500 text-xs font-medium hover:bg-rose-500/15"
                          >
                            <IconTrash size={12} />
                            <span>ลบ</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {formOpen && (
            <ActivityFormModal
              isDark={isDark}
              editingActivity={editingActivity}
              onClose={() => {
                playSound("click");
                setFormOpen(false);
                setEditingActivity(null);
              }}
              onSave={async (payload, editId) => {
                const ok = await onSaveActivity(payload, editId);
                if (ok) {
                  setFormOpen(false);
                  setEditingActivity(null);
                }
                return ok;
              }}
              onError={onError}
            />
          )}
        </section>
      );
    }

    function ActivityFormModal({ isDark, editingActivity, onClose, onSave, onError }) {
      const fileRef = useRef(null);
      const [title, setTitle] = useState(editingActivity?.title || "");
      const [eventDate, setEventDate] = useState(editingActivity?.eventDate || "");
      const [category, setCategory] = useState(editingActivity?.category || "");
      const [location, setLocation] = useState(editingActivity?.location || "");
      const [role, setRole] = useState(editingActivity?.role || "");
      const [summary, setSummary] = useState(editingActivity?.summary || "");
      const [lessonsLearned, setLessonsLearned] = useState(
        editingActivity?.lessonsLearned || ""
      );
      const [imageUrl, setImageUrl] = useState(
        editingActivity?.galleryImages?.[0] || ""
      );
      const [isFeatured, setIsFeatured] = useState(
        Boolean(editingActivity?.isFeatured)
      );
      const [saving, setSaving] = useState(false);

      const handleUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 720);
          playSound("success");
          setImageUrl(dataUrl);
        } catch (err) {
          onError(err?.message || "ไม่สามารถอัปโหลดรูปภาพได้");
        } finally {
          e.target.value = "";
        }
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        if (
          !title.trim() &&
          !summary.trim() &&
          !imageUrl.trim() &&
          !role.trim() &&
          !location.trim() &&
          !lessonsLearned.trim()
        ) {
          onError("กรุณากรอกข้อมูลกิจกรรมหรืออัปโหลดรูปภาพอย่างน้อย 1 รายการ");
          return;
        }
        setSaving(true);
        try {
          const ok = await onSave(
            {
              title: title.trim(),
              eventDate,
              buddhistYear: eventDate ? extractBuddhistYear(eventDate) : "",
              category: category.trim(),
              location: location.trim(),
              role: role.trim(),
              summary: summary.trim(),
              lessonsLearned: lessonsLearned.trim(),
              galleryImages: imageUrl.trim() ? [imageUrl.trim()] : [],
              isFeatured,
            },
            editingActivity?.id
          );
          if (ok) {
            playSound("success");
          }
        } finally {
          setSaving(false);
        }
      };

      const inputClass = `w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none ${
        isDark
          ? "border-white/15 bg-black text-white focus:border-white/50"
          : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
      }`;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div
            className={`animate-modal w-full max-w-2xl rounded-2xl border p-6 sm:p-7 shadow-2xl my-8 max-h-[90vh] overflow-y-auto ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-current/10">
              <h3 className="text-lg font-semibold">
                {editingActivity ? "แก้ไขข้อมูลกิจกรรม" : "บันทึกกิจกรรมใหม่"}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างกิจกรรม"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-current/10"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">ชื่อกิจกรรมหรือเหตุการณ์</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ระบุชื่อกิจกรรม"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">วันที่จัดกิจกรรม</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className={`${inputClass} min-w-0 max-w-full appearance-none`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">ประเภทกิจกรรม</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="งานอาสา ค่ายวิชาการ โครงการพัฒนา"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
              </div>

              <div className="min-w-0">
                <label className="block text-xs font-medium mb-1">สถานที่</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="ระบุสถานที่จัดกิจกรรม"
                  className={`${inputClass} min-w-0 max-w-full`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">บทบาทหน้าที่</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="ระบุบทบาทความรับผิดชอบ"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">สรุปรายละเอียดกิจกรรม</label>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="อธิบายภาพรวมและผลการดำเนินงาน"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">สิ่งที่ได้เรียนรู้</label>
                <textarea
                  rows={2}
                  value={lessonsLearned}
                  onChange={(e) => setLessonsLearned(e.target.value)}
                  placeholder="สรุปบทเรียนหรือทักษะที่ได้รับ"
                  className={inputClass}
                />
              </div>

              <div
                className={`rounded-xl border p-3.5 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <label className="block text-xs font-medium mb-2">
                  ภาพบรรยากาศกิจกรรม บีบอัดอัตโนมัติ
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  className="hidden"
                />
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="ตัวอย่างภาพบรรยากาศกิจกรรม"
                    className="w-full max-h-48 object-cover rounded-lg border border-current/15 mb-3"
                  />
                )}
                <div className="flex items-center gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      fileRef.current?.click();
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                      isDark
                        ? "border-white/20 bg-white/10 text-white"
                        : "border-zinc-300 bg-white text-zinc-900"
                    }`}
                  >
                    <IconUpload size={13} />
                    <span>อัปโหลดรูปภาพ</span>
                  </button>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => setImageUrl("")}
                      className="text-xs text-rose-500 hover:underline"
                    >
                      ลบรูปภาพ
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="หรือวางลิงก์รูปภาพบรรยากาศ"
                  className={inputClass}
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded"
                />
                <span>แสดงเป็นกิจกรรมเด่น</span>
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                    isDark
                      ? "border-white/15 text-zinc-300 hover:bg-white/10"
                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium disabled:opacity-50 ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  {saving ? "กำลังบันทึก..." : "บันทึกกิจกรรม"}
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ==================== SECTION 4: GALLERY / MOMENTS ====================
    function GallerySection({
      isDark,
      moments,
      isAdmin,
      onAddMoment,
      onDeleteMoment,
      onError,
    }) {
      const [activeIndex, setActiveIndex] = useState(null);
      const [addModalOpen, setAddModalOpen] = useState(false);

      useEffect(() => {
        if (activeIndex === null) return;
        const handleKey = (e) => {
          if (e.key === "Escape") {
            setActiveIndex(null);
          } else if (e.key === "ArrowRight") {
            playSound("click");
            setActiveIndex((idx) =>
              idx === null ? null : (idx + 1) % moments.length
            );
          } else if (e.key === "ArrowLeft") {
            playSound("click");
            setActiveIndex((idx) =>
              idx === null ? null : (idx - 1 + moments.length) % moments.length
            );
          }
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
      }, [activeIndex, moments.length]);

      const activeMoment =
        activeIndex !== null && moments[activeIndex] ? moments[activeIndex] : null;

      return (
        <section
          id="gallery-section"
          className={`border-t transition-colors duration-300 ${
            isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-white"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-20 md:px-12 lg:px-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div
                  className={`text-xs uppercase tracking-widest mb-2 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  04 / อัลบั้มภาพความทรงจำ
                </div>
                <h2 className="text-2xl sm:text-4xl font-medium tracking-tight">
                  คลังภาพถ่ายและบรรยากาศกิจกรรม
                </h2>
                <p
                  className={`text-sm sm:text-base mt-2 max-w-2xl leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  เลือกชมภาพความทรงจำจากเหตุการณ์ต่างๆ ในรูปแบบตาราง และคลิกเพื่อเปิดดูภาพขนาดใหญ่พร้อมคำบรรยายประกอบ
                </p>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    playSound("open");
                    setAddModalOpen(true);
                  }}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium self-start sm:self-auto whitespace-nowrap ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  <IconPlus size={16} />
                  <span>เพิ่มภาพความทรงจำ</span>
                </button>
              )}
            </div>

            {moments.length === 0 ? (
              <div
                className={`rounded-2xl border p-12 text-center ${
                  isDark
                    ? "border-white/10 bg-zinc-950/60 text-zinc-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
              >
                ยังไม่มีภาพความทรงจำที่บันทึกไว้ กดปุ่มเพิ่มภาพความทรงจำด้านบนเพื่อเพิ่มภาพถ่าย
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {moments.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col group ${
                      isDark
                        ? "border-white/10 bg-zinc-950 hover:border-white/30"
                        : "border-zinc-200 bg-white hover:border-zinc-400 shadow-sm"
                    }`}
                  >
                    {item.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          playSound("open");
                          setActiveIndex(idx);
                        }}
                        aria-label={`เปิดภาพขนาดใหญ่ ${item.eventTitle || item.caption || "ภาพความทรงจำ"}`}
                        className="block w-full aspect-[4/3] overflow-hidden bg-zinc-900 text-left"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.caption || item.eventTitle || "ภาพความทรงจำ"}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>
                    )}

                    <div className="p-4 flex flex-col flex-grow justify-between gap-3">
                      <div>
                        {(item.category || item.eventDate) && (
                          <div
                            className={`text-xs mb-1 ${
                              isDark ? "text-zinc-400" : "text-zinc-500"
                            }`}
                          >
                            {[
                              item.category,
                              item.eventDate ? formatFormalThaiDate(item.eventDate) : "",
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        )}
                        {(item.caption || item.eventTitle) && (
                          <p className="text-sm font-medium leading-snug line-clamp-3">
                            {item.caption || item.eventTitle}
                          </p>
                        )}
                      </div>

                      {isAdmin && !item.isLocalSeed && (
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              playSound("delete");
                              onDeleteMoment(item);
                            }}
                            aria-label={`ลบภาพ ${item.caption || item.eventTitle || "รายการนี้"}`}
                            className="inline-flex items-center gap-1 text-xs text-rose-500 hover:underline"
                          >
                            <IconTrash size={12} />
                            <span>ลบภาพ</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {activeMoment && activeIndex !== null && (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            >
              <div className="relative w-full max-w-4xl flex flex-col items-center">
                <div className="w-full flex items-center justify-between text-white mb-3">
                  <div className="text-xs text-zinc-300">
                    {[
                      activeMoment.category,
                      formatFormalThaiDate(activeMoment.eventDate),
                      activeMoment.location,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setActiveIndex(null);
                    }}
                    aria-label="ปิดมุมมองภาพขนาดใหญ่"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                  >
                    <IconX size={18} />
                  </button>
                </div>

                <div className="relative w-full flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setActiveIndex(
                        (activeIndex - 1 + moments.length) % moments.length
                      );
                    }}
                    aria-label="ภาพก่อนหน้า"
                    className="absolute left-2 sm:left-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-black"
                  >
                    <IconChevronLeft size={20} />
                  </button>

                  <img
                    src={activeMoment.imageUrl}
                    alt={activeMoment.caption}
                    className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain border border-white/15"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setActiveIndex((activeIndex + 1) % moments.length);
                    }}
                    aria-label="ภาพถัดไป"
                    className="absolute right-2 sm:right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-black"
                  >
                    <IconChevronRight size={20} />
                  </button>
                </div>

                <div className="mt-4 text-center max-w-2xl text-white">
                  <div className="text-base font-medium mb-1">
                    {activeMoment.eventTitle}
                  </div>
                  <p className="text-sm text-zinc-300">{activeMoment.caption}</p>
                </div>
              </div>
            </div>
          )}

          {addModalOpen && (
            <GalleryFormModal
              isDark={isDark}
              onClose={() => {
                playSound("click");
                setAddModalOpen(false);
              }}
              onSave={async (payload) => {
                const ok = await onAddMoment(payload);
                if (ok) {
                  setAddModalOpen(false);
                }
                return ok;
              }}
              onError={onError}
            />
          )}
        </section>
      );
    }

    function GalleryFormModal({ isDark, onClose, onSave, onError }) {
      const fileRef = useRef(null);
      const [imageUrl, setImageUrl] = useState("");
      const [caption, setCaption] = useState("");
      const [eventTitle, setEventTitle] = useState("");
      const [eventDate, setEventDate] = useState("");
      const [location, setLocation] = useState("");
      const [category, setCategory] = useState("");
      const [saving, setSaving] = useState(false);

      const handleUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 720);
          playSound("success");
          setImageUrl(dataUrl);
        } catch (err) {
          onError(err?.message || "ไม่สามารถอัปโหลดรูปภาพได้");
        } finally {
          e.target.value = "";
        }
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        if (!imageUrl.trim() && !caption.trim() && !eventTitle.trim()) {
          onError("กรุณาอัปโหลดรูปภาพหรือกรอกข้อความอย่างน้อย 1 รายการ");
          return;
        }
        setSaving(true);
        try {
          const ok = await onSave({
            imageUrl: imageUrl.trim(),
            caption: caption.trim(),
            eventTitle: eventTitle.trim() || caption.trim(),
            eventDate,
            location: location.trim(),
            category: category.trim(),
          });
          if (ok) {
            playSound("success");
          }
        } finally {
          setSaving(false);
        }
      };

      const inputClass = `w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none ${
        isDark
          ? "border-white/15 bg-black text-white focus:border-white/50"
          : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
      }`;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div
            className={`animate-modal w-full max-w-lg rounded-2xl border p-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-current/10">
              <h3 className="text-lg font-semibold">เพิ่มภาพความทรงจำใหม่</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างเพิ่มภาพ"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-current/10"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div
                className={`rounded-xl border p-3.5 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <label className="block text-xs font-medium mb-2">
                  รูปภาพความทรงจำ บีบอัดอัตโนมัติ
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  className="hidden"
                />
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="ตัวอย่างภาพความทรงจำ"
                    className="w-full max-h-48 object-cover rounded-lg border border-current/15 mb-3"
                  />
                )}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      fileRef.current?.click();
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                      isDark
                        ? "border-white/20 bg-white/10 text-white"
                        : "border-zinc-300 bg-white text-zinc-900"
                    }`}
                  >
                    <IconUpload size={13} />
                    <span>เลือกรูปภาพจากเครื่อง</span>
                  </button>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => setImageUrl("")}
                      className="text-xs text-rose-500 hover:underline"
                    >
                      ลบรูปภาพ
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="หรือวางลิงก์รูปภาพ"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">คำบรรยายภาพ</label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="อธิบายเหตุการณ์ในภาพถ่าย"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">ชื่อเหตุการณ์</label>
                  <input
                    type="text"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="ระบุชื่อกิจกรรม"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">วันที่บันทึก</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className={`${inputClass} min-w-0 max-w-full appearance-none`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">สถานที่</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="ระบุสถานที่"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium mb-1">หมวดหมู่</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="ภาพบรรยากาศ"
                    className={`${inputClass} min-w-0 max-w-full`}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                    isDark
                      ? "border-white/15 text-zinc-300 hover:bg-white/10"
                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium disabled:opacity-50 ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  {saving ? "กำลังบันทึก..." : "บันทึกภาพความทรงจำ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    function safeHttpUrl(u) {
      try {
        if (typeof u !== "string" || !u.trim()) return undefined;
        const parsed = new URL(u, window.location.href);
        return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : undefined;
      } catch {
        return undefined;
      }
    }

    // ==================== SECTION 5: INFORMATION SYSTEMS DIRECTORY ====================
    function SystemsSection({
      isDark,
      isAdmin,
      allCategoryNames,
      selectedCategory,
      onSelectCategory,
      searchQuery,
      onSearchChange,
      combinedSites,
      filteredSites,
      onOpenCategoryModal,
      onAddSite,
      onEditSite,
      onDeleteSite,
    }) {
      return (
        <section
          id="systems-section"
          className={`border-t transition-colors duration-300 ${
            isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50/70"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-20 md:px-12 lg:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div
                  className={`text-xs uppercase tracking-widest mb-2 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  05 / ระบบสารสนเทศ
                </div>
                <h2 className="text-2xl sm:text-4xl font-medium tracking-tight">
                  คลังระบบสารสนเทศและเว็บแอปพลิเคชัน
                </h2>
                <p
                  className={`text-sm sm:text-base mt-2 max-w-2xl leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  ศูนย์รวมเว็บไซต์และเว็บแอปพลิเคชัน แยกตามหมวดหมู่เพื่อความสะดวกในการเข้าใช้งาน
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <IconSearch
                    size={16}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      isDark ? "text-zinc-500" : "text-zinc-400"
                    }`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="ค้นหาระบบสารสนเทศ..."
                    className={`w-full sm:w-64 rounded-lg border pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-colors ${
                      isDark
                        ? "border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500 focus:border-white/40"
                        : "border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900"
                    }`}
                  />
                </div>

                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSound("open");
                        onOpenCategoryModal();
                      }}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                        isDark
                          ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                          : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
                      }`}
                    >
                      จัดการหมวดหมู่
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSound("open");
                        onAddSite();
                      }}
                      className={`rounded-lg px-4 py-2.5 text-sm font-medium hover:scale-[1.02] transition-transform inline-flex items-center gap-1.5 whitespace-nowrap ${
                        isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                      }`}
                    >
                      <IconPlus size={16} />
                      <span>เพิ่มเว็บไซต์</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <aside className="lg:col-span-3 space-y-2">
                {["all", ...allCategoryNames].map((cat) => {
                  const isActive = selectedCategory === cat;
                  const label = cat === "all" ? "ระบบสารสนเทศทั้งหมด" : cat;
                  const count =
                    cat === "all"
                      ? combinedSites.length
                      : combinedSites.filter((s) => s.category === cat).length;

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        playSound("toggle");
                        onSelectCategory(cat);
                      }}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-center justify-between ${
                        isActive
                          ? isDark
                            ? "bg-white text-black border-white font-medium"
                            : "bg-zinc-950 text-white border-zinc-950 font-medium"
                          : isDark
                            ? "bg-zinc-950/60 text-zinc-300 border-white/10 hover:border-white/25 hover:text-white"
                            : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950"
                      }`}
                    >
                      <span className="truncate pr-2">{label}</span>
                      <span className="text-xs font-mono-tabular opacity-75">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </aside>

              <div className="lg:col-span-9 space-y-4">
                {filteredSites.length === 0 ? (
                  <div
                    className={`rounded-2xl border p-12 text-center ${
                      isDark
                        ? "border-white/10 bg-zinc-950/60 text-zinc-400"
                        : "border-zinc-200 bg-white text-zinc-500"
                    }`}
                  >
                    <p
                      className={`text-base font-medium mb-1 ${
                        isDark ? "text-white" : "text-zinc-900"
                      }`}
                    >
                      ยังไม่มีรายการเว็บไซต์ในหมวดหมู่นี้
                    </p>
                    <p className="text-xs sm:text-sm">
                      {isAdmin
                        ? "กดปุ่มเพิ่มเว็บไซต์ด้านบนเพื่อเพิ่มรูปภาพ ชื่อ และลิงก์ระบบสารสนเทศ"
                        : "ผู้ดูแลระบบสามารถเข้าสู่ระบบเพื่อเพิ่มหมวดหมู่และรายการเว็บไซต์ได้"}
                    </p>
                  </div>
                ) : (
                  filteredSites.map((site) => {
                    const isPrivate = site.visibility === "private";
                    const initial = (site.title || "W").charAt(0).toUpperCase();
                    const safeUrl = safeHttpUrl(site.url);

                    return (
                      <div
                        key={site.id}
                        className={`rounded-2xl border p-5 sm:p-6 transition-all group ${
                          isDark
                            ? "border-white/10 bg-zinc-950 hover:border-white/30"
                            : "border-zinc-200 bg-white hover:border-zinc-400 shadow-sm"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <a
                            href={safeUrl}
                            target={safeUrl ? "_blank" : undefined}
                            rel={safeUrl ? "noopener noreferrer" : undefined}
                            onClick={() => playSound("click")}
                            className="flex items-center gap-4 sm:gap-6 flex-grow min-w-0"
                          >
                            {site.imageUrl ? (
                              <img
                                src={site.imageUrl}
                                alt={site.title || "เว็บไซต์"}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border shrink-0 group-hover:scale-105 transition-transform ${
                                  isDark
                                    ? "border-white/15 bg-zinc-900"
                                    : "border-zinc-200 bg-zinc-50"
                                }`}
                              />
                            ) : (
                              <div
                                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center shrink-0 text-2xl font-semibold group-hover:scale-105 transition-transform ${
                                  isDark
                                    ? "border-white/15 bg-white/5 text-white"
                                    : "border-zinc-200 bg-zinc-100 text-zinc-900"
                                }`}
                              >
                                {initial}
                              </div>
                            )}

                            <div className="min-w-0 flex-grow">
                              <div
                                className={`text-xs mb-1.5 flex flex-wrap items-center gap-1.5 ${
                                  isDark ? "text-zinc-400" : "text-zinc-500"
                                }`}
                              >
                                <span>{site.category || "ทั่วไป"}</span>
                                {isPrivate && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1 text-amber-500 font-medium">
                                      <IconLock size={11} />
                                      <span>สิทธิ์ส่วนตัว</span>
                                    </span>
                                  </>
                                )}
                              </div>

                              <h3 className="text-lg sm:text-xl font-semibold tracking-tight group-hover:underline">
                                {site.title || "ระบบสารสนเทศ"}
                              </h3>

                              {site.desc && (
                                <p
                                  className={`text-xs sm:text-sm mt-1 line-clamp-2 ${
                                    isDark ? "text-zinc-400" : "text-zinc-600"
                                  }`}
                                >
                                  {site.desc}
                                </p>
                              )}
                            </div>
                          </a>

                          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                            {isAdmin ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playSound("open");
                                    onEditSite(site);
                                  }}
                                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border transition-colors ${
                                    isDark
                                      ? "border-white/15 bg-white/5 text-white hover:bg-white/15"
                                      : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100"
                                  }`}
                                >
                                  <IconPencil size={13} />
                                  <span>แก้ไข</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playSound("delete");
                                    onDeleteSite(site);
                                  }}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-colors"
                                >
                                  <IconTrash size={13} />
                                  <span>ลบ</span>
                                </button>
                              </>
                            ) : (
                              safeUrl && (
                                <a
                                  href={safeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => playSound("click")}
                                  aria-label={`เปิด ${site.title || "เว็บไซต์"}`}
                                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                                    isDark
                                      ? "border-white/15 text-zinc-300 group-hover:bg-white group-hover:text-black"
                                      : "border-zinc-200 text-zinc-600 group-hover:bg-zinc-950 group-hover:text-white"
                                  }`}
                                >
                                  <IconExternalLink size={16} />
                                </a>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </section>
      );
    }

    // ==================== MODAL COMPONENT 1: ADMIN LOGIN ====================
    function AdminLoginModal({ isDark, onClose, onSuccess }) {
      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const [loading, setLoading] = useState(false);
      const [errorMsg, setErrorMsg] = useState("");

      const handleSubmit = async (e) => {
        e.preventDefault();
        if (!window.__FB__) return;
        setLoading(true);
        setErrorMsg("");
        try {
          const { auth, signInWithEmailAndPassword } = window.__FB__;
          await signInWithEmailAndPassword(auth, email.trim(), password);
          playSound("success");
          onSuccess();
        } catch (err) {
          playSound("delete");
          setErrorMsg("เข้าสู่ระบบไม่สำเร็จ อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        } finally {
          setLoading(false);
        }
      };

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div
            className={`animate-modal w-full max-w-md rounded-2xl border p-6 sm:p-7 shadow-2xl ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold">เข้าสู่ระบบผู้ดูแลระบบ</h3>
                <p className={`text-xs mt-0.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  ยืนยันตัวตนผ่านระบบ Firebase Authentication
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  onClose();
                }}
                aria-label="ปิดหน้าต่างเข้าสู่ระบบ"
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isDark ? "hover:bg-white/10 text-zinc-300" : "hover:bg-zinc-100 text-zinc-500"
                }`}
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  อีเมลผู้ดูแลระบบ
                </label>
                <input
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="natchanonhh02@gmail.com"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                    isDark
                      ? "border-white/15 bg-black text-white focus:border-white/50"
                      : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">รหัสผ่าน</label>
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ระบุรหัสผ่านผู้ดูแลระบบ"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                    isDark
                      ? "border-white/15 bg-black text-white focus:border-white/50"
                      : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
                  }`}
                />
              </div>

              {errorMsg && (
                <div className="text-xs text-rose-500 bg-rose-500/10 border border-rose-500/30 rounded-xl p-3">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full rounded-xl py-2.5 text-sm font-medium transition-transform hover:scale-[1.01] disabled:opacity-50 ${
                  isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                }`}
              >
                {loading ? "กำลังตรวจสอบสิทธิ์..." : "เข้าสู่ระบบหลังบ้าน"}
              </button>
            </form>
          </div>
        </div>
      );
    }

    // ==================== MODAL COMPONENT 2: EDIT HOME PROFILE ====================
    function HomeEditModal({ isDark, initialData, onClose, onSaved, onError }) {
      const p = initialData || {};
      const fileInputRef = useRef(null);
      const [heroEyebrow, setHeroEyebrow] = useState(p.heroEyebrow || "Natthakan Hahab");
      const [avatarUrl, setAvatarUrl] = useState(p.avatarUrl || "");
      const [fullName, setFullName] = useState(p.fullName || "");
      const [role, setRole] = useState(p.role || "");
      const [bio, setBio] = useState(p.bio || "");
      const [stat1Value, setStat1Value] = useState(p.stat1Value || "");
      const [stat1Label, setStat1Label] = useState(p.stat1Label || "");
      const [stat2Value, setStat2Value] = useState(p.stat2Value || "");
      const [stat2Label, setStat2Label] = useState(p.stat2Label || "");
      const [stat3Value, setStat3Value] = useState(p.stat3Value || "");
      const [stat3Label, setStat3Label] = useState(p.stat3Label || "");
      const [education, setEducation] = useState(p.education || "");
      const [skills, setSkills] = useState(p.skills || "");
      const [services, setServices] = useState(p.services || "");
      const [milestones, setMilestones] = useState(p.milestones || []);
      const [saving, setSaving] = useState(false);

      const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 480);
          playSound("success");
          setAvatarUrl(dataUrl);
        } catch (err) {
          onError(err?.message || "ไม่สามารถประมวลผลรูปภาพได้");
        }
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        if (!window.__FB__) return;
        setSaving(true);
        try {
          const { db, doc, setDoc, serverTimestamp } = window.__FB__;
          await setDoc(
            doc(db, "site_settings", "home_profile"),
            {
              heroEyebrow: heroEyebrow.trim() || "Natthakan Hahab",
              avatarUrl: avatarUrl.trim(),
              fullName: fullName.trim(),
              role: role.trim(),
              bio: bio.trim(),
              stat1Value: stat1Value.trim(),
              stat1Label: stat1Label.trim(),
              stat2Value: stat2Value.trim(),
              stat2Label: stat2Label.trim(),
              stat3Value: stat3Value.trim(),
              stat3Label: stat3Label.trim(),
              education: education.trim(),
              skills: skills.trim(),
              services: services.trim(),
              milestones,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
          playSound("success");
          onSaved();
        } catch (err) {
          onError(err?.message || "ไม่สามารถบันทึกข้อมูลได้");
        } finally {
          setSaving(false);
        }
      };

      const inputClass = `w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none ${
        isDark
          ? "border-white/15 bg-black text-white focus:border-white/50"
          : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
      }`;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div
            className={`animate-modal w-full max-w-2xl rounded-2xl border p-6 sm:p-7 shadow-2xl my-8 max-h-[90vh] overflow-y-auto ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-current/10">
              <h3 className="text-lg font-semibold">แก้ไขข้อมูลส่วนบุคคลและประวัติ</h3>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  onClose();
                }}
                aria-label="ปิดหน้าต่างแก้ไขข้อมูลส่วนตัว"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-current/10"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div
                className={`rounded-xl border p-4 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <label className="block text-xs font-medium mb-2">
                  รูปภาพประจำตัว อัปโหลดจากเครื่องหรือระบุลิงก์รูปภาพ
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {avatarUrl && (
                    <img
                      src={avatarUrl}
                      alt="ตัวอย่างรูปประจำตัว"
                      className="w-20 h-20 rounded-2xl object-cover border border-current/15 shrink-0"
                    />
                  )}
                  <div className="flex-grow w-full space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playSound("click");
                          fileInputRef.current?.click();
                        }}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border ${
                          isDark
                            ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                            : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
                        }`}
                      >
                        <IconUpload size={14} />
                        <span>เลือกรูปภาพจากเครื่อง</span>
                      </button>
                      {avatarUrl && (
                        <button
                          type="button"
                          onClick={() => setAvatarUrl("")}
                          className="text-xs text-rose-500 hover:underline"
                        >
                          ลบรูปภาพ
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      placeholder="หรือวางลิงก์รูปภาพ https://..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">
                  ข้อความส่วนบนสุดหน้าแรก
                </label>
                <input
                  type="text"
                  value={heroEyebrow}
                  onChange={(e) => setHeroEyebrow(e.target.value)}
                  placeholder="Natthakan Hahab"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">ชื่อและนามสกุล</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="ระบุชื่อและนามสกุล"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">ตำแหน่งหรือสถานะปัจจุบัน</label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="ระบุตำแหน่งหรือสายงาน"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">ข้อความแนะนำตัว</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="เขียนประวัติย่อและความสนใจในการพัฒนาผลงาน"
                  className={inputClass}
                />
              </div>

              <div
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <div className="text-xs font-medium">ข้อมูลสรุปจุดเด่น 3 รายการ</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={stat1Value}
                      onChange={(e) => setStat1Value(e.target.value)}
                      placeholder="หัวข้อที่ 1"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={stat1Label}
                      onChange={(e) => setStat1Label(e.target.value)}
                      placeholder="คำอธิบายที่ 1"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={stat2Value}
                      onChange={(e) => setStat2Value(e.target.value)}
                      placeholder="หัวข้อที่ 2"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={stat2Label}
                      onChange={(e) => setStat2Label(e.target.value)}
                      placeholder="คำอธิบายที่ 2"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={stat3Value}
                      onChange={(e) => setStat3Value(e.target.value)}
                      placeholder="หัวข้อที่ 3"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={stat3Label}
                      onChange={(e) => setStat3Label(e.target.value)}
                      placeholder="คำอธิบายที่ 3"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">การศึกษาและสังกัด</label>
                <textarea
                  rows={2}
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="ระบุสถาบันการศึกษาและหน่วยงาน"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">
                  ทักษะและความเชี่ยวชาญ คั่นด้วยเครื่องหมายจุลภาค
                </label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="React, TypeScript, Firebase, Node.js"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">
                  ความสนใจและงานที่ให้บริการ
                </label>
                <textarea
                  rows={2}
                  value={services}
                  onChange={(e) => setServices(e.target.value)}
                  placeholder="ระบุขอบเขตงานและความถนัด"
                  className={inputClass}
                />
              </div>

              <div
                className={`rounded-xl border p-3.5 space-y-3 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">ลำดับเหตุการณ์สำคัญของชีวิต</span>
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setMilestones((prev) => [
                        ...prev,
                        { year: "พ.ศ. 2569", title: "", detail: "" },
                      ]);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                  >
                    <IconPlus size={12} />
                    <span>เพิ่มช่วงเวลา</span>
                  </button>
                </div>
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start"
                  >
                    <input
                      type="text"
                      value={m.year}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, year: e.target.value } : item
                          )
                        )
                      }
                      placeholder="พ.ศ."
                      className={`${inputClass} sm:col-span-3`}
                    />
                    <input
                      type="text"
                      value={m.title}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, title: e.target.value } : item
                          )
                        )
                      }
                      placeholder="หัวข้อเหตุการณ์"
                      className={`${inputClass} sm:col-span-4`}
                    />
                    <input
                      type="text"
                      value={m.detail}
                      onChange={(e) =>
                        setMilestones((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, detail: e.target.value } : item
                          )
                        )
                      }
                      placeholder="รายละเอียด"
                      className={`${inputClass} sm:col-span-4`}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        playSound("delete");
                        setMilestones((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      aria-label="ลบช่วงเวลานี้"
                      className="p-2 text-rose-500 hover:bg-rose-500/15 rounded-lg sm:col-span-1 flex justify-center"
                    >
                      <IconTrash size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound("click");
                    onClose();
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                    isDark
                      ? "border-white/15 text-zinc-300 hover:bg-white/10"
                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium disabled:opacity-50 ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  {saving ? "กำลังบันทึก..." : "บันทึกข้อมูลส่วนบุคคล"}
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ==================== MODAL COMPONENT 3: MANAGE CATEGORIES ====================
    function CategoryManageModal({ isDark, categories, onClose, onDeleteCategory, onToast, onError }) {
      const [newName, setNewName] = useState("");
      const [adding, setAdding] = useState(false);

      const handleAdd = async (e) => {
        e.preventDefault();
        const trimmed = newName.trim();
        if (!trimmed) {
          onError("กรุณากรอกชื่อหมวดหมู่ก่อนบันทึก");
          return;
        }
        if (!window.__FB__) return;
        setAdding(true);
        try {
          const { db, collection, addDoc, serverTimestamp } = window.__FB__;
          await addDoc(collection(db, "categories"), {
            name: trimmed,
            order: categories.length + 1,
            createdAt: serverTimestamp(),
          });
          setNewName("");
          playSound("success");
          onToast("เพิ่มหมวดหมู่เรียบร้อยแล้ว");
        } catch (err) {
          onError(err?.message || "ไม่สามารถเพิ่มหมวดหมู่ได้");
        } finally {
          setAdding(false);
        }
      };

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div
            className={`animate-modal w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-current/10">
              <h3 className="text-lg font-semibold">จัดการหมวดหมู่ระบบสารสนเทศ</h3>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  onClose();
                }}
                aria-label="ปิดหน้าต่างจัดการหมวดหมู่"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-current/10"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleAdd} className="flex gap-2 mb-4">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="พิมพ์ชื่อหมวดหมู่ใหม่"
                className={`flex-grow rounded-xl border px-3.5 py-2 text-sm focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-black text-white focus:border-white/50"
                    : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
                }`}
              />
              <button
                type="submit"
                disabled={adding}
                className={`px-4 py-2 rounded-xl text-sm font-medium shrink-0 ${
                  isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                }`}
              >
                เพิ่ม
              </button>
            </form>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {categories.length === 0 ? (
                <p className={`text-xs text-center py-6 ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                  ยังไม่มีหมวดหมู่ที่สร้างไว้
                </p>
              ) : (
                categories.map((cat) => (
                  <div
                    key={cat.id}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm ${
                      isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                    }`}
                  >
                    <span className="font-medium">{cat.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        playSound("delete");
                        onDeleteCategory(cat);
                      }}
                      className="text-xs text-rose-500 hover:underline"
                    >
                      ลบ
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      );
    }

    // ==================== MODAL COMPONENT 4: ADD / EDIT WEBSITE ====================
    function SiteFormModal({
      isDark,
      editingSite,
      existingCategories,
      defaultCategory,
      defaultOrder,
      onClose,
      onSaved,
      onError,
    }) {
      const fileInputRef = useRef(null);
      const [imageUrl, setImageUrl] = useState(editingSite?.imageUrl || "");
      const [title, setTitle] = useState(editingSite?.title || "");
      const [url, setUrl] = useState(editingSite?.url || "");
      const [category, setCategory] = useState(editingSite?.category || defaultCategory || "");
      const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
      const [order, setOrder] = useState(editingSite?.order || defaultOrder || 1);
      const [desc, setDesc] = useState(editingSite?.desc || "");
      const [visibility, setVisibility] = useState(editingSite?.visibility || "public");
      const [saving, setSaving] = useState(false);

      const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 256);
          playSound("success");
          setImageUrl(dataUrl);
        } catch (err) {
          onError(err?.message || "ไม่สามารถประมวลผลรูปภาพได้");
        } finally {
          e.target.value = "";
        }
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() && !url.trim() && !imageUrl.trim() && !desc.trim()) {
          onError("กรุณากรอกข้อมูลเว็บไซต์หรือเพิ่มรูปภาพอย่างน้อย 1 รายการ");
          return;
        }
        if (!window.__FB__) return;
        setSaving(true);

        const targetCol = visibility === "private" ? "private_websites" : "public_websites";
        const catTrimmed = category.trim();

        const payload = {
          imageUrl: imageUrl.trim(),
          title: title.trim(),
          url: url.trim(),
          category: catTrimmed,
          order: Number(order) || 1,
          desc: desc.trim(),
          updatedAt: window.__FB__.serverTimestamp(),
        };

        try {
          const { db, collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } = window.__FB__;

          if (catTrimmed && !existingCategories.includes(catTrimmed)) {
            await addDoc(collection(db, "categories"), {
              name: catTrimmed,
              order: existingCategories.length + 1,
              createdAt: serverTimestamp(),
            });
          }

          if (editingSite) {
            const oldVis = editingSite.visibility || "public";
            if (oldVis !== visibility) {
              const oldCol = oldVis === "private" ? "private_websites" : "public_websites";
              await addDoc(collection(db, targetCol), {
                ...payload,
                createdAt: serverTimestamp(),
              });
              await deleteDoc(doc(db, oldCol, editingSite.id));
            } else {
              await updateDoc(doc(db, targetCol, editingSite.id), payload);
            }
            playSound("success");
            onSaved("อัปเดตข้อมูลเว็บไซต์เรียบร้อยแล้ว");
          } else {
            await addDoc(collection(db, targetCol), {
              ...payload,
              createdAt: serverTimestamp(),
            });
            playSound("success");
            onSaved("เพิ่มเว็บไซต์ใหม่เรียบร้อยแล้ว");
          }
        } catch (err) {
          onError(err?.message || "ไม่สามารถบันทึกข้อมูลเว็บไซต์ได้");
        } finally {
          setSaving(false);
        }
      };

      const inputClass = `w-full rounded-xl border px-3.5 py-2 text-sm focus:outline-none ${
        isDark
          ? "border-white/15 bg-black text-white focus:border-white/50"
          : "border-zinc-300 bg-zinc-50 text-zinc-950 focus:border-zinc-900"
      }`;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div
            className={`animate-modal w-full max-w-lg rounded-2xl border p-6 sm:p-7 shadow-2xl my-8 max-h-[90vh] overflow-y-auto ${
              isDark
                ? "border-white/15 bg-zinc-950 text-white"
                : "border-zinc-200 bg-white text-zinc-950"
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-current/10">
              <h3 className="text-lg font-semibold">
                {editingSite ? "แก้ไขข้อมูลเว็บไซต์" : "เพิ่มเว็บไซต์ใหม่"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  playSound("click");
                  onClose();
                }}
                aria-label="ปิดหน้าต่างข้อมูลเว็บไซต์"
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-current/10"
              >
                <IconX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div
                className={`rounded-xl border p-3.5 ${
                  isDark ? "border-white/10 bg-black" : "border-zinc-200 bg-zinc-50"
                }`}
              >
                <label className="block text-xs font-medium mb-2">
                  รูปภาพหรือโลโก้เว็บไซต์ เลือกรูปภาพหรือวางลิงก์
                </label>
                <div className="flex items-center gap-3.5">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="ตัวอย่างโลโก้"
                      className="w-16 h-16 rounded-xl object-cover border border-current/15 shrink-0"
                    />
                  )}
                  <div className="flex-grow space-y-2 min-w-0">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playSound("click");
                          fileInputRef.current?.click();
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                          isDark
                            ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                            : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
                        }`}
                      >
                        <IconUpload size={13} />
                        <span>เลือกรูปภาพ</span>
                      </button>
                      {imageUrl && (
                        <button
                          type="button"
                          onClick={() => setImageUrl("")}
                          className="text-xs text-rose-500 hover:underline"
                        >
                          ลบรูปภาพ
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="หรือวางลิงก์รูปภาพ https://..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">
                  ชื่อเว็บไซต์หรือระบบสารสนเทศ
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ระบุชื่อเว็บไซต์"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">
                  ลิงก์ URL เว็บไซต์
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <label className="block text-xs font-medium mb-1">หมวดหมู่</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={category}
                      onFocus={() =>
                        existingCategories.length > 0 &&
                        setCategoryDropdownOpen(true)
                      }
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="พิมพ์หรือเลือกหมวดหมู่"
                      className={`${inputClass} pr-9`}
                    />
                    {existingCategories.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          playSound("click");
                          setCategoryDropdownOpen((prev) => !prev);
                        }}
                        aria-label="เลือกหมวดหมู่"
                        className={`absolute right-2.5 p-1 rounded ${
                          isDark ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900"
                        }`}
                      >
                        <IconChevronDown size={15} />
                      </button>
                    )}
                  </div>

                  {categoryDropdownOpen && existingCategories.length > 0 && (
                    <div
                      className={`absolute left-0 right-0 mt-1.5 z-30 rounded-xl border p-1.5 shadow-xl max-h-44 overflow-y-auto ${
                        isDark
                          ? "border-white/15 bg-zinc-900 text-white"
                          : "border-zinc-200 bg-white text-zinc-950"
                      }`}
                    >
                      {existingCategories.map((catName) => {
                        const selected = category === catName;
                        return (
                          <button
                            key={catName}
                            type="button"
                            onClick={() => {
                              playSound("click");
                              setCategory(catName);
                              setCategoryDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                              selected
                                ? isDark
                                  ? "bg-white text-black font-medium"
                                  : "bg-zinc-950 text-white font-medium"
                                : isDark
                                  ? "hover:bg-white/10 text-zinc-200"
                                  : "hover:bg-zinc-100 text-zinc-800"
                            }`}
                          >
                            <span className="truncate">{catName}</span>
                            {selected && <IconCheck size={13} />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    ลำดับการแสดงผล เรียงจากค่าน้อยไปมาก
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">คำอธิบายเพิ่มเติม</label>
                <textarea
                  rows={2}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="อธิบายสั้นๆ เกี่ยวกับเว็บไซต์นี้"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">สิทธิ์การมองเห็น</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("toggle");
                      setVisibility("public");
                    }}
                    className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-medium transition-all ${
                      visibility === "public"
                        ? isDark
                          ? "border-white bg-white text-black"
                          : "border-zinc-950 bg-zinc-950 text-white"
                        : isDark
                          ? "border-white/15 bg-black text-zinc-400 hover:border-white/30"
                          : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    <IconGlobe size={14} />
                    <span>สาธารณะ เปิดเผยทั่วไป</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSound("toggle");
                      setVisibility("private");
                    }}
                    className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-medium transition-all ${
                      visibility === "private"
                        ? "border-amber-500 bg-amber-500 text-black"
                        : isDark
                          ? "border-white/15 bg-black text-zinc-400 hover:border-white/30"
                          : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    <IconLock size={14} />
                    <span>ส่วนตัว เฉพาะผู้ดูแล</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound("click");
                    onClose();
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                    isDark
                      ? "border-white/15 text-zinc-300 hover:bg-white/10"
                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium disabled:opacity-50 ${
                    isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                  }`}
                >
                  {saving ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // ==================== MAIN APP COMPONENT ====================
    function App() {
      const [hasManualTheme, setHasManualTheme] = useState(() => {
        try {
          return Boolean(localStorage.getItem("portal_theme"));
        } catch {
          return false;
        }
      });

      const [theme, setTheme] = useState(() => {
        try {
          const saved = localStorage.getItem("portal_theme");
          if (saved === "dark" || saved === "light") return saved;
        } catch {}
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
          return "dark";
        }
        return "light";
      });

      const isDark = theme === "dark";

      const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

      // Listen to live OS/device theme changes when not manually overridden
      useEffect(() => {
        if (!window.matchMedia) return;
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemThemeChange = (e) => {
          if (!hasManualTheme) {
            setTheme(e.matches ? "dark" : "light");
          }
        };
        if (mediaQuery.addEventListener) {
          mediaQuery.addEventListener("change", handleSystemThemeChange);
          return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
        } else {
          mediaQuery.addListener(handleSystemThemeChange);
          return () => mediaQuery.removeListener(handleSystemThemeChange);
        }
      }, [hasManualTheme]);

      useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
          root.classList.add("dark");
          document.body.className = "bg-black text-white transition-colors duration-300";
        } else {
          root.classList.remove("dark");
          document.body.className = "bg-white text-zinc-950 transition-colors duration-300";
        }
      }, [isDark]);

      const toggleTheme = () => {
        const nextTheme = isDark ? "light" : "dark";
        setTheme(nextTheme);
        setHasManualTheme(true);
        playSound("toggle");
        try {
          localStorage.setItem("portal_theme", nextTheme);
        } catch {}
      };

      const toggleSound = () => {
        if (soundOn && !isAmbientPlaying()) {
          setSoundEnabled(true);
          unlockAudio();
          playSound("toggle");
          return;
        }
        const next = !soundOn;
        setSoundOn(next);
        setSoundEnabled(next);
        if (next) {
          unlockAudio();
          playSound("toggle");
        }
      };

      // Global Web Audio button & link press sound + continuous underwater ambient delegation
      useEffect(() => {
        let lastPressSoundAt = 0;
        const matchInteractive = (target) => {
          if (!target || !target.closest) return null;
          const hit = target.closest(
            'button, a[href], [role="button"], input[type="submit"], input[type="button"], summary'
          );
          if (!hit || hit.getAttribute("data-sound-toggle") === "true") return null;
          return hit;
        };

        if (
          isSoundEnabled() &&
          typeof navigator !== "undefined" &&
          navigator.userActivation &&
          navigator.userActivation.hasBeenActive
        ) {
          unlockAudio();
        }

        const handleTouchStart = (ev) => {
          unlockAudio();
          if (matchInteractive(ev.target)) {
            lastPressSoundAt = Date.now();
            playSound("click", true);
          }
        };

        const handlePointerDown = (ev) => {
          unlockAudio();
          const isPrimary = ev.pointerType === "touch" || ev.button === 0 || ev.button === undefined;
          if (isPrimary && matchInteractive(ev.target)) {
            lastPressSoundAt = Date.now();
            playSound("click", true);
          }
        };

        const handleGlobalClick = (ev) => {
          unlockAudio();
          if (Date.now() - lastPressSoundAt > 300 && matchInteractive(ev.target)) {
            playSound("click", true);
          }
        };

        const handleAnyGestureUnlock = () => unlockAudio();
        const handleVisibility = () => {
          if (document.visibilityState === "visible" && isSoundEnabled()) {
            unlockAudio();
          }
        };

        document.addEventListener("touchstart", handleTouchStart, { capture: true, passive: true });
        document.addEventListener("pointerdown", handlePointerDown, { capture: true, passive: true });
        document.addEventListener("click", handleGlobalClick, { capture: true });
        document.addEventListener("keydown", handleAnyGestureUnlock, { capture: true, passive: true });
        document.addEventListener("visibilitychange", handleVisibility);
        return () => {
          document.removeEventListener("touchstart", handleTouchStart, { capture: true });
          document.removeEventListener("pointerdown", handlePointerDown, { capture: true });
          document.removeEventListener("click", handleGlobalClick, { capture: true });
          document.removeEventListener("keydown", handleAnyGestureUnlock, { capture: true });
          document.removeEventListener("visibilitychange", handleVisibility);
        };
      }, []);

      // Firebase & Data State
      const [fbReady, setFbReady] = useState(Boolean(window.__FB__));
      const [currentUser, setCurrentUser] = useState(null);
      const [remoteProfile, setRemoteProfile] = useState(null);
      const [categories, setCategories] = useState([]);
      const [publicSites, setPublicSites] = useState([]);
      const [privateSites, setPrivateSites] = useState([]);
      const [remoteStories, setRemoteStories] = useState([]);
      const [remoteActivities, setRemoteActivities] = useState([]);
      const [remoteMoments, setRemoteMoments] = useState([]);
      const [remoteComments, setRemoteComments] = useState([]);

      // Local Interactive State
      const [localLikes, setLocalLikes] = useState({});
      const [localViews, setLocalViews] = useState({});
      const [localComments, setLocalComments] = useState(() => {
        try {
          const raw = localStorage.getItem("portal_local_comments");
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [likedStoryIds, setLikedStoryIds] = useState(() => {
        try {
          const raw = localStorage.getItem("portal_liked_stories");
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [localStories, setLocalStories] = useState(() => {
        try {
          const raw = localStorage.getItem("portal_local_stories");
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [localActivities, setLocalActivities] = useState(() => {
        try {
          const raw = localStorage.getItem("portal_local_activities");
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [localMoments, setLocalMoments] = useState(() => {
        try {
          const raw = localStorage.getItem("portal_local_moments");
          return raw ? JSON.parse(raw) : [];
        } catch {
          return [];
        }
      });
      const [localCanvasLayouts, setLocalCanvasLayouts] = useState(() => {
        try {
          const raw = localStorage.getItem("portal_canvas_layouts");
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      });

      const [selectedCategory, setSelectedCategory] = useState("all");
      const [searchQuery, setSearchQuery] = useState("");

      // Custom In-App Modals
      const [loginModalOpen, setLoginModalOpen] = useState(false);
      const [homeEditModalOpen, setHomeEditModalOpen] = useState(false);
      const [canvasDesignerOpen, setCanvasDesignerOpen] = useState(false);
      const [categoryModalOpen, setCategoryModalOpen] = useState(false);
      const [siteModalOpen, setSiteModalOpen] = useState(false);
      const [editingSite, setEditingSite] = useState(null);

      // Custom System Confirm & Notice Dialog State
      const [confirmDialog, setConfirmDialog] = useState({
        open: false,
        title: "",
        message: "",
        confirmLabel: "ยืนยัน",
        onConfirm: null,
      });
      const [noticeDialog, setNoticeDialog] = useState({
        open: false,
        title: "",
        message: "",
      });
      const [toastMessage, setToastMessage] = useState("");

      const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => {
          setToastMessage((prev) => (prev === msg ? "" : prev));
        }, 3200);
      };

      const showSystemNotice = (title, message) => {
        setNoticeDialog({ open: true, title, message });
      };

      const showSystemConfirm = ({ title, message, confirmLabel = "ยืนยันการลบ", onConfirm }) => {
        setConfirmDialog({ open: true, title, message, confirmLabel, onConfirm });
      };

      // Wait for Firebase Ready
      useEffect(() => {
        if (window.__FB__) {
          setFbReady(true);
          return;
        }
        const handler = () => setFbReady(true);
        window.addEventListener("firebase-ready", handler);
        return () => window.removeEventListener("firebase-ready", handler);
      }, []);

      // Subscribe to Firebase Auth & Firestore
      useEffect(() => {
        if (!fbReady || !window.__FB__) return;
        const {
          auth,
          db,
          onAuthStateChanged,
          collection,
          doc,
          onSnapshot,
        } = window.__FB__;

        let unsubPrivate = null;

        const unsubHome = onSnapshot(
          doc(db, "site_settings", "home_profile"),
          (snap) => setRemoteProfile(snap.exists() ? snap.data() : null),
          () => {}
        );

        const unsubCats = onSnapshot(
          collection(db, "categories"),
          (snap) => {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
            setCategories(list);
          },
          () => {}
        );

        const unsubPublic = onSnapshot(
          collection(db, "public_websites"),
          (snap) => {
            const list = snap.docs.map((d) => ({
              id: d.id,
              visibility: "public",
              ...d.data(),
            }));
            setPublicSites(list);
          },
          () => {}
        );

        const unsubStories = onSnapshot(
          collection(db, "stories"),
          (snap) => {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
            setRemoteStories(list);
          },
          () => {}
        );

        const unsubActivities = onSnapshot(
          collection(db, "activities"),
          (snap) => {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (b.eventDate || "").localeCompare(a.eventDate || ""));
            setRemoteActivities(list);
          },
          () => {}
        );

        const unsubMoments = onSnapshot(
          collection(db, "gallery_moments"),
          (snap) => {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (b.eventDate || "").localeCompare(a.eventDate || ""));
            setRemoteMoments(list);
          },
          () => {}
        );

        const unsubComments = onSnapshot(
          collection(db, "story_comments"),
          (snap) => {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
            setRemoteComments(list);
          },
          () => {}
        );

        const unsubAuth = onAuthStateChanged(auth, (user) => {
          setCurrentUser(user);
          if (user) {
            if (unsubPrivate) unsubPrivate();
            unsubPrivate = onSnapshot(
              collection(db, "private_websites"),
              (snap) => {
                const list = snap.docs.map((d) => ({
                  id: d.id,
                  visibility: "private",
                  ...d.data(),
                }));
                setPrivateSites(list);
              },
              () => setPrivateSites([])
            );
          } else {
            if (unsubPrivate) {
              unsubPrivate();
              unsubPrivate = null;
            }
            setPrivateSites([]);
          }
        });

        return () => {
          unsubHome();
          unsubCats();
          unsubPublic();
          unsubStories();
          unsubActivities();
          unsubMoments();
          unsubComments();
          unsubAuth();
          if (unsubPrivate) unsubPrivate();
        };
      }, [fbReady]);

      const activeProfile = useMemo(() => {
        const clean = (val) => (val || "").trim();
        const rp = remoteProfile || {};
        const isInitialNull = remoteProfile === null;
        const merged = {
          heroEyebrow: clean(rp.heroEyebrow) || "Natthakan Hahab",
          avatarUrl: clean(rp.avatarUrl),
          fullName: clean(rp.fullName) || (isInitialNull ? "NATTHAKAN HAHAB" : ""),
          role: clean(rp.role) || (isInitialNull ? "นักศึกษาชั้นปีที่ 2" : ""),
          bio: clean(rp.bio),
          stat1Value: clean(rp.stat1Value),
          stat1Label: clean(rp.stat1Label),
          stat2Value: clean(rp.stat2Value),
          stat2Label: clean(rp.stat2Label),
          stat3Value: clean(rp.stat3Value),
          stat3Label: clean(rp.stat3Label),
          education: clean(rp.education),
          skills: clean(rp.skills),
          services: clean(rp.services),
          socialLinks: clean(rp.socialLinks),
          milestones: rp.milestones && rp.milestones.length > 0 ? rp.milestones : [],
        };
        merged.canvasLayouts =
          rp.canvasLayouts ||
          localCanvasLayouts ||
          createDefaultCanvasLayouts(merged);
        return merged;
      }, [remoteProfile, localCanvasLayouts]);

      const profileFallbackStories = useMemo(
        () => (Array.isArray(remoteProfile?.portalStories) ? remoteProfile.portalStories : []),
        [remoteProfile]
      );
      const profileFallbackActivities = useMemo(
        () => (Array.isArray(remoteProfile?.portalActivities) ? remoteProfile.portalActivities : []),
        [remoteProfile]
      );
      const profileFallbackMoments = useMemo(
        () => (Array.isArray(remoteProfile?.portalMoments) ? remoteProfile.portalMoments : []),
        [remoteProfile]
      );
      const profileFallbackComments = useMemo(
        () => (Array.isArray(remoteProfile?.portalComments) ? remoteProfile.portalComments : []),
        [remoteProfile]
      );

      const effectiveStories = useMemo(() => {
        const mergedMap = new Map();
        for (const s of [...remoteStories, ...profileFallbackStories, ...localStories]) {
          if (!mergedMap.has(s.id)) mergedMap.set(s.id, s);
        }
        return Array.from(mergedMap.values())
          .map((s) => ({
            ...s,
            tags: s.tags || [],
            views: (Number(s.views) || 0) + (localViews[s.id] || 0),
            likes: (Number(s.likes) || 0) + (localLikes[s.id] || 0),
          }))
          .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      }, [remoteStories, profileFallbackStories, localStories, localViews, localLikes]);

      const effectiveActivities = useMemo(() => {
        const mergedMap = new Map();
        for (const a of [...remoteActivities, ...profileFallbackActivities, ...localActivities]) {
          if (!mergedMap.has(a.id)) mergedMap.set(a.id, a);
        }
        return Array.from(mergedMap.values()).sort((a, b) =>
          (b.eventDate || "").localeCompare(a.eventDate || "")
        );
      }, [remoteActivities, profileFallbackActivities, localActivities]);

      const effectiveGallery = useMemo(() => {
        const mergedMomentsMap = new Map();
        for (const m of [...remoteMoments, ...profileFallbackMoments, ...localMoments]) {
          if (!mergedMomentsMap.has(m.id)) mergedMomentsMap.set(m.id, m);
        }
        return collectGalleryFromActivitiesAndMoments(
          effectiveActivities,
          Array.from(mergedMomentsMap.values())
        );
      }, [effectiveActivities, remoteMoments, profileFallbackMoments, localMoments]);

      const commentsByStory = useMemo(() => {
        const map = {};
        const mergedMap = new Map();
        for (const c of [...remoteComments, ...profileFallbackComments, ...localComments]) {
          if (!mergedMap.has(c.id)) mergedMap.set(c.id, c);
        }
        for (const c of mergedMap.values()) {
          if (!map[c.storyId]) map[c.storyId] = [];
          map[c.storyId].push(c);
        }
        return map;
      }, [remoteComments, profileFallbackComments, localComments]);

      // Combined & Filtered Websites
      const combinedSites = useMemo(() => {
        return [...publicSites, ...privateSites].sort(
          (a, b) => (Number(a.order) || 999) - (Number(b.order) || 999)
        );
      }, [publicSites, privateSites]);

      const allCategoryNames = useMemo(() => {
        const fromSaved = categories.map((c) => c.name).filter(Boolean);
        const fromSites = combinedSites.map((s) => s.category).filter(Boolean);
        return [...new Set([...fromSaved, ...fromSites])];
      }, [categories, combinedSites]);

      useEffect(() => {
        if (selectedCategory !== "all" && !allCategoryNames.includes(selectedCategory)) {
          setSelectedCategory("all");
        }
      }, [allCategoryNames, selectedCategory]);

      const filteredSites = useMemo(() => {
        let list = combinedSites;
        if (selectedCategory !== "all") {
          list = list.filter((s) => s.category === selectedCategory);
        }
        const q = searchQuery.trim().toLowerCase();
        if (q) {
          list = list.filter(
            (s) =>
              (s.title || "").toLowerCase().includes(q) ||
              (s.desc || "").toLowerCase().includes(q) ||
              (s.category || "").toLowerCase().includes(q)
          );
        }
        return list;
      }, [combinedSites, selectedCategory, searchQuery]);

      // Logout Handler
      const handleLogout = async () => {
        if (!window.__FB__) return;
        playSound("delete");
        await window.__FB__.signOut(window.__FB__.auth);
        showToast("ออกจากระบบผู้ดูแลระบบเรียบร้อยแล้ว");
      };

      const handleSaveCanvasLayouts = async (layouts) => {
        setLocalCanvasLayouts(layouts);
        try {
          localStorage.setItem("portal_canvas_layouts", JSON.stringify(layouts));
        } catch {}

        if (currentUser && window.__FB__) {
          try {
            const { db, doc, setDoc, serverTimestamp } = window.__FB__;
            await setDoc(
              doc(db, "site_settings", "home_profile"),
              {
                canvasLayouts: layouts,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
          } catch (err) {
            showSystemNotice(
              "ไม่สามารถบันทึกผังไปยังฐานข้อมูลได้",
              err?.message || "เกิดข้อผิดพลาด"
            );
            return;
          }
        }
        setCanvasDesignerOpen(false);
        showToast("บันทึกผังข้อมูลส่วนบุคคลแยกตามอุปกรณ์เรียบร้อยแล้ว");
      };

      const handleOpenStory = async (story) => {
        document.title = `${story.title} · Natchanon`;
        if (story.isLocalSeed || !window.__FB__) {
          setLocalViews((prev) => ({
            ...prev,
            [story.id]: (prev[story.id] || 0) + 1,
          }));
          return;
        }
        try {
          const { db, doc, updateDoc, increment } = window.__FB__;
          await updateDoc(doc(db, "stories", story.id), {
            views: increment(1),
          });
        } catch {
          setLocalViews((prev) => ({
            ...prev,
            [story.id]: (prev[story.id] || 0) + 1,
          }));
        }
      };

      const handleLikeStory = async (story) => {
        const already = likedStoryIds.includes(story.id);
        const delta = already ? -1 : 1;
        const nextIds = already
          ? likedStoryIds.filter((id) => id !== story.id)
          : [...likedStoryIds, story.id];

        setLikedStoryIds(nextIds);
        try {
          localStorage.setItem("portal_liked_stories", JSON.stringify(nextIds));
        } catch {}

        if (story.isLocalSeed || !window.__FB__) {
          setLocalLikes((prev) => ({
            ...prev,
            [story.id]: (prev[story.id] || 0) + delta,
          }));
          return;
        }

        try {
          const { db, doc, updateDoc, increment } = window.__FB__;
          await updateDoc(doc(db, "stories", story.id), {
            likes: increment(delta),
          });
        } catch {
          setLocalLikes((prev) => ({
            ...prev,
            [story.id]: (prev[story.id] || 0) + delta,
          }));
        }
      };

      const handleShareStory = async (story) => {
        const shareUrl = `${window.location.origin}${window.location.pathname}#stories-section`;
        try {
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(`${story.title} ${shareUrl}`);
          }
          showToast("คัดลอกลิงก์บทความเรียบร้อยแล้ว");
        } catch {
          showToast("พร้อมส่งต่อลิงก์บทความแล้ว");
        }
      };

      const handleAddComment = async (storyId, author, message) => {
        const createdAt = new Date().toISOString().slice(0, 10);
        const isSeed = storyId.startsWith("story-");
        if (!isSeed && window.__FB__) {
          try {
            const { db, collection, addDoc } = window.__FB__;
            await addDoc(collection(db, "story_comments"), {
              storyId,
              author,
              message,
              createdAt,
            });
            showToast("บันทึกความคิดเห็นเรียบร้อยแล้ว");
            return;
          } catch {}
        }

        const entry = {
          id: `cmt-${Date.now()}`,
          storyId,
          author,
          message,
          createdAt,
        };
        setLocalComments((prev) => {
          const next = [entry, ...prev];
          try {
            localStorage.setItem("portal_local_comments", JSON.stringify(next));
          } catch {}
          return next;
        });
        showToast("บันทึกความคิดเห็นเรียบร้อยแล้ว");
      };

      const handleSaveStory = async (payload, editId) => {
        if (window.__FB__) {
          try {
            const { db, collection, addDoc, updateDoc, doc, serverTimestamp } = window.__FB__;
            if (editId && !editId.startsWith("fb-story-")) {
              await updateDoc(doc(db, "stories", editId), {
                ...payload,
                updatedAt: serverTimestamp(),
              });
              showToast("อัปเดตบทความเรียบร้อยแล้ว");
              return true;
            } else if (!editId) {
              await addDoc(collection(db, "stories"), {
                ...payload,
                views: 0,
                likes: 0,
                createdTimestamp: serverTimestamp(),
              });
              showToast("เผยแพร่บทความใหม่เรียบร้อยแล้ว");
              return true;
            }
          } catch (err) {
            const code = err?.code || "";
            if (code !== "permission-denied" && currentUser) {
              showSystemNotice(
                "ไม่สามารถบันทึกบทความได้",
                err?.message || "เกิดข้อผิดพลาด"
              );
              return false;
            }
          }
        }

        const baseList = profileFallbackStories.length > 0 ? profileFallbackStories : localStories;
        const updatedList = editId
          ? baseList.map((s) => (s.id === editId ? { ...s, ...payload } : s))
          : [
              {
                id: `fb-story-${Date.now()}`,
                ...payload,
                views: 0,
                likes: 0,
              },
              ...baseList,
            ];

        setLocalStories(updatedList);
        try {
          localStorage.setItem("portal_local_stories", JSON.stringify(updatedList));
        } catch {}

        if (currentUser && window.__FB__) {
          try {
            const { db, doc, setDoc, serverTimestamp } = window.__FB__;
            await setDoc(
              doc(db, "site_settings", "home_profile"),
              {
                portalStories: updatedList,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
          } catch (fallbackErr) {
            showSystemNotice(
              "ไม่สามารถบันทึกบทความได้",
              fallbackErr?.message || "เกิดข้อผิดพลาด"
            );
            return false;
          }
        }
        showToast(editId ? "อัปเดตบทความเรียบร้อยแล้ว" : "บันทึกบทความเรียบร้อยแล้ว");
        return true;
      };

      const handleDeleteStory = (story) => {
        showSystemConfirm({
          title: "ยืนยันการลบบทความ",
          message: `ท่านต้องการลบบทความเรื่อง ${story.title || "รายการนี้"} ใช่หรือไม่`,
          confirmLabel: "ลบบทความ",
          onConfirm: async () => {
            if (story.id.startsWith("fb-story-")) {
              const nextLocal = localStories.filter((s) => s.id !== story.id);
              const nextRemote = profileFallbackStories.filter((s) => s.id !== story.id);
              setLocalStories(nextLocal);
              try {
                localStorage.setItem("portal_local_stories", JSON.stringify(nextLocal));
              } catch {}
              if (currentUser && window.__FB__) {
                const { db, doc, setDoc, serverTimestamp } = window.__FB__;
                await setDoc(
                  doc(db, "site_settings", "home_profile"),
                  { portalStories: nextRemote, updatedAt: serverTimestamp() },
                  { merge: true }
                );
              }
              showToast("ลบบทความเรียบร้อยแล้ว");
              return;
            }
            if (!window.__FB__) return;
            try {
              const { db, deleteDoc, doc } = window.__FB__;
              await deleteDoc(doc(db, "stories", story.id));
              showToast("ลบบทความเรียบร้อยแล้ว");
            } catch (err) {
              showSystemNotice("ไม่สามารถลบบทความได้", err?.message || "เกิดข้อผิดพลาด");
            }
          },
        });
      };

      const handleSaveActivity = async (payload, editId) => {
        if (window.__FB__) {
          try {
            const { db, collection, addDoc, updateDoc, doc, serverTimestamp } = window.__FB__;
            if (editId && !editId.startsWith("fb-act-")) {
              await updateDoc(doc(db, "activities", editId), {
                ...payload,
                updatedAt: serverTimestamp(),
              });
              showToast("อัปเดตข้อมูลกิจกรรมเรียบร้อยแล้ว");
              return true;
            } else if (!editId) {
              await addDoc(collection(db, "activities"), {
                ...payload,
                createdAt: serverTimestamp(),
              });
              showToast("บันทึกกิจกรรมใหม่เรียบร้อยแล้ว");
              return true;
            }
          } catch (err) {
            const code = err?.code || "";
            if (code !== "permission-denied" && currentUser) {
              showSystemNotice(
                "ไม่สามารถบันทึกกิจกรรมได้",
                err?.message || "เกิดข้อผิดพลาด"
              );
              return false;
            }
          }
        }

        const baseList =
          profileFallbackActivities.length > 0 ? profileFallbackActivities : localActivities;
        const updatedList = editId
          ? baseList.map((a) => (a.id === editId ? { ...a, ...payload } : a))
          : [{ id: `fb-act-${Date.now()}`, ...payload }, ...baseList];

        setLocalActivities(updatedList);
        try {
          localStorage.setItem("portal_local_activities", JSON.stringify(updatedList));
        } catch {}

        if (currentUser && window.__FB__) {
          try {
            const { db, doc, setDoc, serverTimestamp } = window.__FB__;
            await setDoc(
              doc(db, "site_settings", "home_profile"),
              {
                portalActivities: updatedList,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
          } catch (fallbackErr) {
            showSystemNotice(
              "ไม่สามารถบันทึกกิจกรรมได้",
              fallbackErr?.message || "เกิดข้อผิดพลาด"
            );
            return false;
          }
        }
        showToast(editId ? "อัปเดตข้อมูลกิจกรรมเรียบร้อยแล้ว" : "บันทึกกิจกรรมเรียบร้อยแล้ว");
        return true;
      };

      const handleDeleteActivity = (act) => {
        showSystemConfirm({
          title: "ยืนยันการลบกิจกรรม",
          message: `ท่านต้องการลบกิจกรรมเรื่อง ${act.title || "รายการนี้"} ใช่หรือไม่`,
          confirmLabel: "ลบกิจกรรม",
          onConfirm: async () => {
            if (act.id.startsWith("fb-act-")) {
              const nextLocal = localActivities.filter((a) => a.id !== act.id);
              const nextRemote = profileFallbackActivities.filter((a) => a.id !== act.id);
              setLocalActivities(nextLocal);
              try {
                localStorage.setItem("portal_local_activities", JSON.stringify(nextLocal));
              } catch {}
              if (currentUser && window.__FB__) {
                const { db, doc, setDoc, serverTimestamp } = window.__FB__;
                await setDoc(
                  doc(db, "site_settings", "home_profile"),
                  { portalActivities: nextRemote, updatedAt: serverTimestamp() },
                  { merge: true }
                );
              }
              showToast("ลบข้อมูลกิจกรรมเรียบร้อยแล้ว");
              return;
            }
            if (!window.__FB__) return;
            try {
              const { db, deleteDoc, doc } = window.__FB__;
              await deleteDoc(doc(db, "activities", act.id));
              showToast("ลบข้อมูลกิจกรรมเรียบร้อยแล้ว");
            } catch (err) {
              showSystemNotice("ไม่สามารถลบกิจกรรมได้", err?.message || "เกิดข้อผิดพลาด");
            }
          },
        });
      };

      const handleAddMoment = async (payload) => {
        if (window.__FB__) {
          try {
            const { db, collection, addDoc, serverTimestamp } = window.__FB__;
            await addDoc(collection(db, "gallery_moments"), {
              ...payload,
              createdAt: serverTimestamp(),
            });
            showToast("บันทึกภาพความทรงจำเรียบร้อยแล้ว");
            return true;
          } catch (err) {
            const code = err?.code || "";
            if (code !== "permission-denied" && currentUser) {
              showSystemNotice(
                "ไม่สามารถบันทึกภาพความทรงจำได้",
                err?.message || "เกิดข้อผิดพลาด"
              );
              return false;
            }
          }
        }

        const baseList =
          profileFallbackMoments.length > 0 ? profileFallbackMoments : localMoments;
        const updatedList = [{ id: `fb-mom-${Date.now()}`, ...payload }, ...baseList];

        setLocalMoments(updatedList);
        try {
          localStorage.setItem("portal_local_moments", JSON.stringify(updatedList));
        } catch {}

        if (currentUser && window.__FB__) {
          try {
            const { db, doc, setDoc, serverTimestamp } = window.__FB__;
            await setDoc(
              doc(db, "site_settings", "home_profile"),
              {
                portalMoments: updatedList,
                updatedAt: serverTimestamp(),
              },
              { merge: true }
            );
          } catch (fallbackErr) {
            showSystemNotice(
              "ไม่สามารถบันทึกภาพความทรงจำได้",
              fallbackErr?.message || "เกิดข้อผิดพลาด"
            );
            return false;
          }
        }
        showToast("บันทึกภาพความทรงจำเรียบร้อยแล้ว");
        return true;
      };

      const handleDeleteMoment = (moment) => {
        showSystemConfirm({
          title: "ยืนยันการลบภาพความทรงจำ",
          message: `ท่านต้องการลบภาพ ${moment.caption || moment.eventTitle || "รายการนี้"} ออกจากอัลบั้มใช่หรือไม่`,
          confirmLabel: "ลบภาพ",
          onConfirm: async () => {
            if (moment.id.startsWith("fb-mom-")) {
              const nextLocal = localMoments.filter((m) => m.id !== moment.id);
              const nextRemote = profileFallbackMoments.filter((m) => m.id !== moment.id);
              setLocalMoments(nextLocal);
              try {
                localStorage.setItem("portal_local_moments", JSON.stringify(nextLocal));
              } catch {}
              if (currentUser && window.__FB__) {
                const { db, doc, setDoc, serverTimestamp } = window.__FB__;
                await setDoc(
                  doc(db, "site_settings", "home_profile"),
                  { portalMoments: nextRemote, updatedAt: serverTimestamp() },
                  { merge: true }
                );
              }
              showToast("ลบภาพความทรงจำเรียบร้อยแล้ว");
              return;
            }
            if (!window.__FB__) return;
            try {
              const { db, deleteDoc, doc } = window.__FB__;
              await deleteDoc(doc(db, "gallery_moments", moment.id));
              showToast("ลบภาพความทรงจำเรียบร้อยแล้ว");
            } catch (err) {
              showSystemNotice("ไม่สามารถลบภาพได้", err?.message || "เกิดข้อผิดพลาด");
            }
          },
        });
      };

      const requestDeleteSite = (site) => {
        showSystemConfirm({
          title: "ยืนยันการลบเว็บไซต์",
          message: `ท่านต้องการลบ ${site.title || "รายการนี้"} ออกจากรายการระบบสารสนเทศใช่หรือไม่`,
          confirmLabel: "ลบรายการ",
          onConfirm: async () => {
            try {
              const { db, deleteDoc, doc } = window.__FB__;
              const colName = site.visibility === "private" ? "private_websites" : "public_websites";
              await deleteDoc(doc(db, colName, site.id));
              showToast("ลบรายการเว็บไซต์เรียบร้อยแล้ว");
            } catch (err) {
              showSystemNotice("ไม่สามารถลบข้อมูลได้", err?.message || "เกิดข้อผิดพลาด");
            }
          },
        });
      };

      const requestDeleteCategory = (cat) => {
        showSystemConfirm({
          title: "ยืนยันการลบหมวดหมู่",
          message: `ท่านต้องการลบหมวดหมู่ ${cat.name} ใช่หรือไม่`,
          confirmLabel: "ลบหมวดหมู่",
          onConfirm: async () => {
            try {
              const { db, deleteDoc, doc } = window.__FB__;
              await deleteDoc(doc(db, "categories", cat.id));
              showToast("ลบหมวดหมู่เรียบร้อยแล้ว");
            } catch (err) {
              showSystemNotice("ไม่สามารถลบหมวดหมู่ได้", err?.message || "เกิดข้อผิดพลาด");
            }
          },
        });
      };

      const latestStory = effectiveStories[0];
      const featuredActivity =
        effectiveActivities.find((a) => a.isFeatured) || effectiveActivities[0];
      const hasAboutSection = Boolean(
        currentUser ||
          activeProfile.avatarUrl ||
          activeProfile.fullName ||
          activeProfile.role ||
          activeProfile.bio ||
          activeProfile.education ||
          activeProfile.skills ||
          activeProfile.services ||
          activeProfile.stat1Value ||
          activeProfile.stat1Label ||
          activeProfile.stat2Value ||
          activeProfile.stat2Label ||
          activeProfile.stat3Value ||
          activeProfile.stat3Label ||
          (activeProfile.milestones && activeProfile.milestones.length > 0)
      );
      const showStoriesSection = true;
      const showActivitiesSection = true;
      const showGallerySection = true;

      const navItems = [
        { href: "#systems-section", label: "ระบบสารสนเทศ" },
        ...(hasAboutSection ? [{ href: "#about-section", label: "ข้อมูลส่วนตัว" }] : []),
        ...(showStoriesSection ? [{ href: "#stories-section", label: "เรื่องเล่า" }] : []),
        ...(showActivitiesSection ? [{ href: "#activities-section", label: "กิจกรรม" }] : []),
        ...(showGallerySection ? [{ href: "#gallery-section", label: "อัลบั้มภาพ" }] : []),
      ];

      return (
        <div className={`min-h-screen font-geist transition-colors duration-300 ${isDark ? "bg-black text-white" : "bg-white text-zinc-950"}`}>

          {/* ===================================================================== */}
          {/* SECTION 0: FULLSCREEN IMMERSIVE OCEAN HERO                            */}
          {/* ===================================================================== */}
          <section className={`relative min-h-screen w-full overflow-hidden font-geist ${isDark ? "bg-black" : "bg-white"}`}>
            <video
              src={HERO_VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover object-[70%_center] z-0"
            />

            <div
              className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
                isDark
                  ? "bg-gradient-to-r from-black/80 via-black/45 to-black/20"
                  : "bg-gradient-to-r from-white/95 via-white/85 to-white/40"
              }`}
            />

            {/* Navbar */}
            <header className="relative z-30 flex items-center justify-between gap-8 px-6 py-5 md:px-12 lg:px-16">
              <div className="flex items-center gap-10">
                <a
                  href="#"
                  onClick={() => playSound("click")}
                  className={`inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight sm:text-xl whitespace-nowrap shrink-0 transition-colors ${
                    isDark ? "text-white" : "text-zinc-950"
                  }`}
                >
                  <img
                    src={BRAND_LOGO_URL}
                    alt="Natchanon"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover shrink-0 shadow-xs"
                  />
                  <span>Natchanon</span>
                </a>

                <nav className="hidden md:flex items-center gap-7">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => playSound("click")}
                      className={`text-sm whitespace-nowrap shrink-0 transition-colors hover:underline ${
                        isDark
                          ? "text-white/85 hover:text-white"
                          : "text-zinc-700 hover:text-zinc-950"
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  data-sound-toggle="true"
                  onClick={toggleSound}
                  title={soundOn ? "ปิดเสียงระบบ" : "เปิดเสียงระบบ"}
                  aria-label={soundOn ? "ปิดเสียงระบบ" : "เปิดเสียงระบบ"}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:scale-105 active:scale-95 ${
                    isDark
                      ? "bg-white/10 border-white/15 text-white hover:bg-white/20"
                      : "bg-zinc-950/5 border-zinc-950/15 text-zinc-900 hover:bg-zinc-950/10"
                  }`}
                >
                  {soundOn ? <IconVolume2 size={18} /> : <IconVolumeX size={18} />}
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  title={isDark ? "สลับเป็นโหมดสีขาว" : "สลับเป็นโหมดสีดำ"}
                  aria-label="สลับโหมดสีหน้าจอ"
                  className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:scale-105 active:scale-95 ${
                    isDark
                      ? "bg-white/10 border-white/15 text-white hover:bg-white/20"
                      : "bg-zinc-950/5 border-zinc-950/15 text-zinc-900 hover:bg-zinc-950/10"
                  }`}
                >
                  {isDark ? <IconSun size={18} /> : <IconMoon size={18} />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSound("open");
                    setMobileMenuOpen((prev) => !prev);
                  }}
                  aria-label="เปิดเมนูนำทาง"
                  className={`md:hidden relative w-10 h-10 z-50 flex items-center justify-center rounded-lg active:scale-90 transition-transform ${
                    isDark ? "text-white" : "text-zinc-950"
                  }`}
                >
                  <span
                    className={`absolute transition-all duration-300 ${
                      mobileMenuOpen
                        ? "rotate-90 opacity-0 scale-75"
                        : "rotate-0 opacity-100 scale-100"
                    }`}
                  >
                    <IconMenu size={22} />
                  </span>
                  <span
                    className={`absolute transition-all duration-300 ${
                      mobileMenuOpen
                        ? "rotate-0 opacity-100 scale-100"
                        : "-rotate-90 opacity-0 scale-75"
                    }`}
                  >
                    <IconX size={22} />
                  </span>
                </button>
              </div>
            </header>

            {/* Mobile Fullscreen Overlay Menu */}
            <div
              className={`fixed inset-x-0 top-0 z-20 md:hidden backdrop-blur-xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isDark ? "bg-black/[0.98] text-white" : "bg-white/[0.98] text-zinc-950"
              } ${
                mobileMenuOpen
                  ? "h-screen opacity-100"
                  : "h-0 opacity-0 pointer-events-none"
              }`}
            >
              <div
                className={`flex h-full flex-col justify-center px-8 transition-all duration-500 delay-100 ${
                  mobileMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className="flex flex-col space-y-5">
                  {[...navItems, { href: "#contact-section", label: "ติดต่อ" }].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        playSound("click");
                        setMobileMenuOpen(false);
                      }}
                      className={`text-2xl font-medium transition-colors ${
                        isDark ? "text-white/90 hover:text-white" : "text-zinc-800 hover:text-black"
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col justify-between min-h-[calc(100vh-80px)] px-6 pb-10 pt-10 sm:pb-12 sm:pt-14 md:px-12 md:pb-14 md:pt-16 lg:px-16">
              <div className="max-w-3xl">
                <div
                  className={`text-xs sm:text-sm mb-4 sm:mb-6 animate-[fadeSlideUp_0.8s_ease_0.2s_both] ${
                    isDark ? "text-white/90" : "text-zinc-700 font-medium"
                  }`}
                >
                  {activeProfile.heroEyebrow || "Natthakan Hahab"}
                </div>

                <h1
                  className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight animate-[fadeSlideUp_0.8s_ease_0.4s_both] ${
                    isDark ? "text-white" : "text-zinc-950"
                  }`}
                >
                  Welcome to the
                  <br />
                  Natchanon,
                  <br />
                  Information Systems.
                </h1>
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <p
                    className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-5 animate-[fadeSlideUp_0.8s_ease_0.7s_both] ${
                      isDark ? "text-white/75" : "text-zinc-700"
                    }`}
                  >
                    ศูนย์รวมระบบสารสนเทศ พัฒนาและรวบรวมเครื่องมือดิจิทัลไว้อย่างเป็นระบบ พร้อมพื้นที่บันทึกข้อมูลส่วนตัวและเรื่องราว
                  </p>

                  <div className="flex flex-wrap items-center gap-3 animate-[fadeSlideUp_0.8s_ease_0.9s_both]">
                    <a
                      href="#systems-section"
                      onClick={() => playSound("click")}
                      className={`rounded-lg px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium hover:scale-105 transition-transform inline-flex items-center gap-2 whitespace-nowrap ${
                        isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                      }`}
                    >
                      <span>ระบบสารสนเทศ</span>
                      <IconArrowRight size={16} />
                    </a>

                    {hasAboutSection && (
                      <a
                        href="#about-section"
                        onClick={() => playSound("click")}
                        className={`rounded-lg px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium border hover:scale-105 transition-transform inline-flex items-center gap-2 whitespace-nowrap ${
                          isDark
                            ? "border-white/25 bg-white/5 text-white hover:bg-white/10"
                            : "border-zinc-300 bg-white/85 text-zinc-900 hover:bg-white"
                        }`}
                      >
                        <span>ข้อมูลส่วนตัว</span>
                      </a>
                    )}

                    {showStoriesSection && (
                      <a
                        href="#stories-section"
                        onClick={() => playSound("click")}
                        className={`rounded-lg px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium border hover:scale-105 transition-transform inline-flex items-center gap-2 whitespace-nowrap ${
                          isDark
                            ? "border-white/25 bg-white/5 text-white hover:bg-white/10"
                            : "border-zinc-300 bg-white/85 text-zinc-900 hover:bg-white"
                        }`}
                      >
                        <span>พื้นที่เล่าเรื่อง</span>
                      </a>
                    )}
                  </div>
                </div>

                {(latestStory || featuredActivity) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
                    {latestStory && (
                      <a
                        href="#stories-section"
                        onClick={() => playSound("click")}
                        className={`rounded-xl border p-4 backdrop-blur-md transition-colors ${
                          isDark
                            ? "border-white/15 bg-black/55 hover:border-white/35"
                            : "border-zinc-200 bg-white/80 hover:border-zinc-400"
                        }`}
                      >
                        <div
                          className={`text-xs mb-1 ${
                            isDark ? "text-zinc-400" : "text-zinc-500"
                          }`}
                        >
                          {["เรื่องเล่าล่าสุด", latestStory.category]
                            .filter(Boolean)
                            .join(" · ")}
                        </div>
                        <div className="text-sm font-medium line-clamp-1">
                          {latestStory.title || latestStory.content || "บันทึกเรื่องราวและรูปภาพ"}
                        </div>
                      </a>
                    )}

                    {featuredActivity && (
                      <a
                        href="#activities-section"
                        onClick={() => playSound("click")}
                        className={`rounded-xl border p-4 backdrop-blur-md transition-colors ${
                          isDark
                            ? "border-white/15 bg-black/55 hover:border-white/35"
                            : "border-zinc-200 bg-white/80 hover:border-zinc-400"
                        }`}
                      >
                        <div
                          className={`text-xs mb-1 ${
                            isDark ? "text-zinc-400" : "text-zinc-500"
                          }`}
                        >
                          {[
                            "กิจกรรมเด่น",
                            featuredActivity.buddhistYear
                              ? `พ.ศ. ${featuredActivity.buddhistYear}`
                              : "",
                            featuredActivity.location,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </div>
                        <div className="text-sm font-medium line-clamp-1">
                          {featuredActivity.title || featuredActivity.summary || "บันทึกกิจกรรม"}
                        </div>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* SECTION 1: PERSONAL FREEFORM CANVAS & MILESTONES */}
          <FreeformProfileCanvas
            isDark={isDark}
            profile={activeProfile}
            isAdmin={Boolean(currentUser)}
            onEditProfile={() => setHomeEditModalOpen(true)}
            onOpenDesigner={() => setCanvasDesignerOpen(true)}
          />

          {/* SECTION 2: STORIES / BLOG */}
          {showStoriesSection && (
            <StorySection
              isDark={isDark}
              stories={effectiveStories}
              commentsByStory={commentsByStory}
              likedStoryIds={likedStoryIds}
              isAdmin={Boolean(currentUser)}
              onOpenStory={handleOpenStory}
              onLikeStory={handleLikeStory}
              onShareStory={handleShareStory}
              onAddComment={handleAddComment}
              onSaveStory={handleSaveStory}
              onDeleteStory={handleDeleteStory}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {/* SECTION 3: ACTIVITIES & EVENTS TIMELINE */}
          {showActivitiesSection && (
            <ActivitySection
              isDark={isDark}
              activities={effectiveActivities}
              isAdmin={Boolean(currentUser)}
              onSaveActivity={handleSaveActivity}
              onDeleteActivity={handleDeleteActivity}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {/* SECTION 4: GALLERY / MOMENTS */}
          {showGallerySection && (
            <GallerySection
              isDark={isDark}
              moments={effectiveGallery}
              isAdmin={Boolean(currentUser)}
              onAddMoment={handleAddMoment}
              onDeleteMoment={handleDeleteMoment}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {/* SECTION 5: INFORMATION SYSTEMS DIRECTORY */}
          <SystemsSection
            isDark={isDark}
            isAdmin={Boolean(currentUser)}
            allCategoryNames={allCategoryNames}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            combinedSites={combinedSites}
            filteredSites={filteredSites}
            onOpenCategoryModal={() => setCategoryModalOpen(true)}
            onAddSite={() => {
              setEditingSite(null);
              setSiteModalOpen(true);
            }}
            onEditSite={(site) => {
              setEditingSite(site);
              setSiteModalOpen(true);
            }}
            onDeleteSite={requestDeleteSite}
          />

          {/* SECTION 6: FOOTER & SINGLE ADMIN PORTAL BUTTON */}
          <footer
            id="contact-section"
            className={`border-t transition-colors duration-300 ${
              isDark ? "border-white/10 bg-zinc-950" : "border-zinc-200 bg-zinc-50"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 py-16 md:px-12 lg:px-16">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-current/10">
                <div>
                  <div className={`text-xs uppercase tracking-widest mb-2 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                    06 / ติดต่อ
                  </div>
                  <div className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight mb-3">
                    <img
                      src={BRAND_LOGO_URL}
                      alt="Natchanon"
                      className="w-7 h-7 rounded-lg object-cover shrink-0"
                    />
                    <span>Natchanon Portal</span>
                  </div>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                    ศูนย์รวมระบบสารสนเทศ บันทึกเรื่องราว กิจกรรม และผลงานดิจิทัลส่วนบุคคล
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-3">
                    ที่อยู่
                  </h3>
                  <div className={`text-sm leading-relaxed space-y-1 ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                    <p className={`font-medium ${isDark ? "text-white" : "text-zinc-900"}`}>ที่ทำการส่วนตัว</p>
                    <p>ต.คอหงส์ อ.หาดใหญ่</p>
                    <p>จ.สงขลา 90110</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-3">
                    ช่องทางติดต่อ
                  </h3>
                  <div className={`text-sm space-y-2.5 ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                    <div>
                      <span className={`block text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>อีเมล</span>
                      <a
                        href="mailto:natchanonhh02@gmail.com"
                        onClick={() => playSound("click")}
                        className="hover:underline break-all"
                      >
                        natchanonhh02@gmail.com
                      </a>
                    </div>
                    <div>
                      <span className={`block text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>โทรศัพท์</span>
                      <a
                        href="tel:0650341801"
                        onClick={() => playSound("click")}
                        className="hover:underline"
                      >
                        065-034-1801
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-3">
                    ระบบจัดการหลังบ้าน
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                    สำหรับผู้ดูแลระบบในการออกแบบผังข้อมูลส่วนตัว จัดการเรื่องเล่า กิจกรรม ภาพถ่าย หมวดหมู่ และรายการเว็บไซต์
                  </p>
                  <div className="space-y-2">
                    {currentUser ? (
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-500 text-sm font-medium hover:bg-rose-500/20 transition-colors"
                      >
                        <span>ออกจากระบบผู้ดูแลระบบ</span>
                        <IconArrowRight size={15} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          playSound("open");
                          setLoginModalOpen(true);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                          isDark
                            ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                            : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
                        }`}
                      >
                        <span>สำหรับผู้ดูแลระบบ</span>
                        <IconArrowRight size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className={`pt-6 flex flex-col sm:flex-row items-center justify-between text-xs gap-2 ${isDark ? "text-zinc-500" : "text-zinc-500"}`}>
                <div>© 2026 Natchanon Information Systems Portal. All Rights Reserved.</div>
                <div>
                  {hasManualTheme
                    ? isDark
                      ? "โหมดสีดำ กำหนดค่าด้วยตนเอง"
                      : "โหมดสีขาว กำหนดค่าด้วยตนเอง"
                    : "ธีมตามค่าเริ่มต้นอุปกรณ์"}
                </div>
              </div>
            </div>
          </footer>

          {/* ===================================================================== */}
          {/* CUSTOM IN-APP SYSTEM MODALS                                           */}
          {/* ===================================================================== */}

          {loginModalOpen && (
            <AdminLoginModal
              isDark={isDark}
              onClose={() => setLoginModalOpen(false)}
              onSuccess={() => {
                setLoginModalOpen(false);
                showToast("เข้าสู่ระบบผู้ดูแลระบบสำเร็จ");
              }}
            />
          )}

          {homeEditModalOpen && (
            <HomeEditModal
              isDark={isDark}
              initialData={activeProfile}
              onClose={() => setHomeEditModalOpen(false)}
              onSaved={() => {
                setHomeEditModalOpen(false);
                showToast("บันทึกข้อมูลส่วนบุคคลเรียบร้อยแล้ว");
              }}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {canvasDesignerOpen && (
            <CanvasDesignerModal
              isDark={isDark}
              profile={activeProfile}
              onClose={() => setCanvasDesignerOpen(false)}
              onSave={handleSaveCanvasLayouts}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {categoryModalOpen && (
            <CategoryManageModal
              isDark={isDark}
              categories={categories}
              onClose={() => setCategoryModalOpen(false)}
              onDeleteCategory={requestDeleteCategory}
              onToast={showToast}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {siteModalOpen && (
            <SiteFormModal
              isDark={isDark}
              editingSite={editingSite}
              existingCategories={allCategoryNames}
              defaultCategory={selectedCategory !== "all" ? selectedCategory : ""}
              defaultOrder={combinedSites.length + 1}
              onClose={() => {
                setSiteModalOpen(false);
                setEditingSite(null);
              }}
              onSaved={(msg) => {
                setSiteModalOpen(false);
                setEditingSite(null);
                showToast(msg);
              }}
              onError={(msg) => showSystemNotice("เกิดข้อผิดพลาด", msg)}
            />
          )}

          {confirmDialog.open && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <div
                className={`animate-modal w-full max-w-sm rounded-2xl border p-6 shadow-2xl ${
                  isDark
                    ? "border-white/15 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-950"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center shrink-0">
                    <IconAlertCircle size={20} />
                  </div>
                  <h3 className="text-base font-semibold">{confirmDialog.title}</h3>
                </div>
                <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                  {confirmDialog.message}
                </p>
                <div className="flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setConfirmDialog((prev) => ({ ...prev, open: false }));
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      isDark
                        ? "border-white/15 text-zinc-300 hover:bg-white/10"
                        : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const fn = confirmDialog.onConfirm;
                      setConfirmDialog((prev) => ({ ...prev, open: false }));
                      if (fn) await fn();
                    }}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-rose-600 hover:bg-rose-500 text-white transition-colors"
                  >
                    {confirmDialog.confirmLabel}
                  </button>
                </div>
              </div>
            </div>
          )}

          {noticeDialog.open && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <div
                className={`animate-modal w-full max-w-sm rounded-2xl border p-6 shadow-2xl ${
                  isDark
                    ? "border-white/15 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-950"
                }`}
              >
                <h3 className="text-base font-semibold mb-2">{noticeDialog.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                  {noticeDialog.message}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setNoticeDialog({ open: false, title: "", message: "" });
                    }}
                    className={`px-5 py-2 rounded-lg text-sm font-medium ${
                      isDark ? "bg-white text-black" : "bg-zinc-950 text-white"
                    }`}
                  >
                    ตกลง
                  </button>
                </div>
              </div>
            </div>
          )}

          {toastMessage && (
            <div
              className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium shadow-xl animate-modal ${
                isDark
                  ? "border-white/15 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-zinc-950 text-white"
              }`}
            >
              {toastMessage}
            </div>
          )}
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<App />);
