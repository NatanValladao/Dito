import test from "node:test";
import assert from "node:assert/strict";
import {
  SITE,
  WHATSAPP_LINKS,
  INTRO_COPY,
  METHOD_STEPS,
  PRICING_TIERS,
  TESTIMONIALS,
  MENTOR_COPY,
  HERO_FLOAT_CARDS,
  CHEAT_SHEET_EXAMPLE,
} from "./content.ts";

test("WhatsApp links point to Natan's verified number with encoded PT-BR messages", () => {
  for (const url of Object.values(WHATSAPP_LINKS)) {
    assert.ok(url.startsWith("https://wa.me/5521984055465?text="));
    const parsed = new URL(url);
    assert.ok(parsed.searchParams.get("text")!.length > 20);
  }
});

test("Contact email uses ASCII spelling without tilde", () => {
  assert.equal(SITE.email, "natan.valladao@gmail.com");
  assert.doesNotMatch(SITE.email, /[ãõáéíóú]/i);
});

test("Pricing tiers keep transparent round R$ 600 and R$ 350 boundaries", () => {
  assert.equal(PRICING_TIERS.completo.price, 600);
  assert.equal(PRICING_TIERS.essencial.price, 350);
  assert.equal(TESTIMONIALS.length, 3);
});

test("Zero-lero and product boundary invariants hold across all copy", () => {
  const allCopy = JSON.stringify({
    SITE,
    INTRO_COPY,
    METHOD_STEPS,
    PRICING_TIERS,
    TESTIMONIALS,
    MENTOR_COPY,
    HERO_FLOAT_CARDS,
    CHEAT_SHEET_EXAMPLE,
  });

  const forbidden = [
    /diagnose/i,
    /cultura inglesa/i,
    /\bB2\b/,
    /codex/i,
    /protocolo definitivo/i,
    /excelência aguarda/i,
    /valores clássicos/i,
    /não é apenas/i,
    /não se trata de/i,
    /é importante ressaltar/i,
    /vale destacar/i,
    /estaremos enviando/i,
    /jornada transformadora/i,
  ];

  for (const pattern of forbidden) {
    assert.doesNotMatch(allCopy, pattern, `Forbidden phrase matched: ${pattern}`);
  }
});
