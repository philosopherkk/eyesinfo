import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AUDIO_AUTHORITY_RIBBON,
  AUDIO_SPEEDS,
  audioLangForLocale,
  clampSeek,
  formatAudioClock,
  formatAudioSpeed,
  pickAudioLang,
  topicHasAudio,
  type AudioManifest,
} from "./topic-audio.ts";

const empty: AudioManifest = { version: 1, tracks: {} };

const pilot: AudioManifest = {
  version: 1,
  tracks: {
    d1: {
      yue: { src: "/audio/yue/d1.m4a" },
      en: { src: "/audio/en/d1.m4a" },
    },
    d2: {
      yue: { hash: "abc" },
    },
  },
};

describe("topic audio helpers", () => {
  it("maps page locale to the default spoken track", () => {
    assert.equal(audioLangForLocale("zh-Hant"), "yue");
    assert.equal(audioLangForLocale("zh-Hans"), "cmn");
    assert.equal(audioLangForLocale("en"), "en");
    assert.equal(audioLangForLocale("ja"), "ja");
  });

  it("hides topics that are absent or have no playable src", () => {
    assert.equal(topicHasAudio(empty, "d1"), false);
    assert.equal(topicHasAudio(pilot, "t-cataract"), false);
    assert.equal(topicHasAudio(pilot, "d2"), false);
    assert.equal(topicHasAudio(pilot, "d1"), true);
  });

  it("prefers the locale-matched track, then the first playable fallback", () => {
    const tracks = pilot.tracks.d1!;
    assert.equal(pickAudioLang(tracks, "zh-Hant"), "yue");
    assert.equal(pickAudioLang(tracks, "en"), "en");
    assert.equal(pickAudioLang(tracks, "ja"), "yue");
    assert.equal(pickAudioLang(tracks, "zh-Hans"), "yue");
  });

  it("clamps seek within the track", () => {
    assert.equal(clampSeek(3, -10, 40), 0);
    assert.equal(clampSeek(35, 10, 40), 40);
    assert.equal(clampSeek(12, 10, 40), 22);
  });

  it("formats a mm:ss clock", () => {
    assert.equal(formatAudioClock(0), "0:00");
    assert.equal(formatAudioClock(75.9), "1:15");
    assert.equal(formatAudioClock(Number.NaN), "0:00");
  });

  it("offers 1.5x and 2.0x and labels whole-number speed as 2.0x", () => {
    assert.deepEqual([...AUDIO_SPEEDS], [0.85, 1, 1.25, 1.5, 2]);
    assert.equal(formatAudioSpeed(0.85), "0.85x");
    assert.equal(formatAudioSpeed(1), "1x");
    assert.equal(formatAudioSpeed(1.25), "1.25x");
    assert.equal(formatAudioSpeed(1.5), "1.5x");
    assert.equal(formatAudioSpeed(2), "2.0x");
  });

  it("keeps the Traditional Chinese authority ribbon", () => {
    assert.match(AUDIO_AUTHORITY_RIBBON, /以本站繁體中文版為準/);
    assert.match(AUDIO_AUTHORITY_RIBBON, /不能代替註冊醫生/);
  });
});
