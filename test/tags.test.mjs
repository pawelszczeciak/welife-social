// Hashtagi per platforma: TikTok dostaje dodatkowe tagi z post.tiktok.tags, YouTube #shorts przy rolkach.
import { test } from "node:test";
import assert from "node:assert/strict";
import { withTags, textFor, validate } from "../scripts/lib.mjs";

const CAP = "Pierwsza linia\n\nTreść opisu.\n\n#planposiłków #obiad #welifeworld";
const post = (over = {}) => ({ id: "2026-12-12-1230-x", publish_at: "2026-12-12T12:30:00+01:00", type: "reel", media: ["media/a.mp4"], caption: CAP, ...over });

test("withTags: dokleja do linii hashtagów, bez powtórzeń i bez względu na wielkość liter", () => {
  assert.equal(withTags(CAP, ["#przepisy", "#Obiad", "gotowaniewdomu"]), "Pierwsza linia\n\nTreść opisu.\n\n#planposiłków #obiad #welifeworld #przepisy #gotowaniewdomu");
  assert.equal(withTags(CAP, []), CAP);
  assert.equal(withTags(CAP), CAP);
  assert.equal(withTags("Bez tagów.", ["#a"]), "Bez tagów.\n\n#a");
});

test("TikTok: opis + post.tiktok.tags; Instagram i Facebook bez zmian", () => {
  const p = post({ tiktok: { tags: ["#przepisy", "#gotowaniewdomu", "#pomysłnaobiad"] } });
  assert.match(textFor(p, "tiktok"), /#welifeworld #przepisy #gotowaniewdomu #pomysłnaobiad$/);
  assert.equal(textFor(p, "instagram"), CAP);
  assert.equal(textFor(p, "facebook"), CAP);
  assert.equal(textFor(post(), "tiktok"), CAP);
});

test("YouTube: #shorts w linii hashtagów rolki, przed linkiem", () => {
  const t = textFor(post(), "youtube");
  assert.match(t, /#welifeworld #shorts\n\nhttps:\/\/welife\.world\/\?utm_source=youtube/);
  assert.match(textFor(post({ youtube: { description: "Opis." } }), "youtube"), /^Opis\.\n\n#shorts$/);
});

test("limity hashtagów: Instagram 5, TikTok 8 (5 z opisu + 3 dodatkowe)", () => {
  const five = "Linia\n\n#a #b #c #d #welifeworld";
  const tt = post({ caption: five, platforms: ["tiktok"], tiktok: { tags: ["#e", "#f", "#g"] } });
  assert.ok(!validate(tt, "tiktok").some((e) => /hashtag/.test(e)));
  const tt9 = post({ caption: five, platforms: ["tiktok"], tiktok: { tags: ["#e", "#f", "#g", "#h"] } });
  assert.ok(validate(tt9, "tiktok").some((e) => /9 hashtagów, limit to 8/.test(e)));
  const ig6 = post({ caption: `${five} #e`, platforms: ["instagram"] });
  assert.ok(validate(ig6, "instagram").some((e) => /6 hashtagów, limit to 5/.test(e)));
});
