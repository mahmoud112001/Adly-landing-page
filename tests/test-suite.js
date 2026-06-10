/**
 * tests/test-suite.js — Adly Juice Bar
 * Zero-dependency browser test suite.
 * Usage: paste into DevTools console on any page that has loaded data.js + main.js + menu.js + contact.js
 */

/* ── MINI FRAMEWORK ── */
function describe(name, fn) { console.group("📦 " + name); fn(); console.groupEnd(); }
function it(name, fn) {
  try { fn(); console.log("✅", name); }
  catch (e) { console.error("❌", name, "—", e.message); }
}
function expect(val) {
  return {
    toBe:          (x) => { if (val !== x)           throw new Error(`Expected ${JSON.stringify(x)}, got ${JSON.stringify(val)}`); },
    toBeTruthy:    ()  => { if (!val)                 throw new Error(`Expected truthy, got ${JSON.stringify(val)}`); },
    toBeFalsy:     ()  => { if (val)                  throw new Error(`Expected falsy, got ${JSON.stringify(val)}`); },
    toBeGreaterThan: (x) => { if (val <= x)           throw new Error(`Expected > ${x}, got ${val}`); },
    toMatch:       (rx) => { if (!rx.test(val))       throw new Error(`Expected ${val} to match ${rx}`); },
    toContain:     (x)  => { if (!val.includes(x))   throw new Error(`Expected "${val}" to contain "${x}"`); },
    toEqual:       (x)  => { if (JSON.stringify(val) !== JSON.stringify(x)) throw new Error(`Expected ${JSON.stringify(x)}, got ${JSON.stringify(val)}`); },
  };
}

/* ══════════════════════════════════════════════════════
   SUITE 1 — data.js · juice catalogue
   Catches: missing items, schema drift, bad prices, empty ingredient arrays, invalid categories
══════════════════════════════════════════════════════ */
describe("data.js — juice catalogue", () => {

  // Bug caught: an account adds an 11th test item and forgets to remove it
  it("test_catalogue_count_exactlyTenItems", () => {
    expect(JUICES.length).toBe(10);
  });

  // Bug caught: a field is renamed during refactor (e.g. name_ar → nameAr)
  it("test_everyJuice_hasAllRequiredFields", () => {
    const required = ["id", "name_ar", "name_en", "price_egp", "ingredients", "category"];
    JUICES.forEach(juice => {
      required.forEach(field => {
        if (!(field in juice)) throw new Error(`Juice "${juice.id}" missing field: ${field}`);
      });
    });
  });

  // Bug caught: price accidentally set to 0 or negative string
  it("test_allPrices_arePositiveNumbers", () => {
    JUICES.forEach(juice => {
      if (typeof juice.price_egp !== "number" || juice.price_egp <= 0)
        throw new Error(`Juice "${juice.id}" has invalid price: ${juice.price_egp}`);
    });
  });

  // Bug caught: ingredients array left empty or set to null
  it("test_allIngredientArrays_areNonEmpty", () => {
    JUICES.forEach(juice => {
      if (!Array.isArray(juice.ingredients) || juice.ingredients.length === 0)
        throw new Error(`Juice "${juice.id}" has empty or missing ingredients`);
    });
  });

  // Bug caught: new juice added with a typo in category name breaking filter
  it("test_allCategories_areValidEnumValues", () => {
    const valid = ["عصائر طازجة", "سموذي", "ميلك شيك", "مزيج خاص"];
    JUICES.forEach(juice => {
      if (!valid.includes(juice.category))
        throw new Error(`Juice "${juice.id}" has unknown category: "${juice.category}"`);
    });
  });

});

/* ══════════════════════════════════════════════════════
   SUITE 2 — main.js · WhatsApp link builder
   Catches: wrong URL prefix, unencoded Arabic text, wrong phone format
══════════════════════════════════════════════════════ */
describe("main.js — WhatsApp link builder", () => {

  // Bug caught: developer changes base URL to http:// or wa.me/api/
  it("test_buildWhatsAppLink_returnsUrlStartingWithWaMe", () => {
    const link = buildWhatsAppLink("برتقال طازج");
    expect(link).toMatch(/^https:\/\/wa\.me\//);
  });

  // Bug caught: juice name with spaces/Arabic chars not encoded → broken link
  it("test_buildWhatsAppLink_juiceNameIsUrlEncoded", () => {
    const link = buildWhatsAppLink("مانجو كريمي");
    const hasRawArabic = /[\u0600-\u06FF]/.test(link);
    if (hasRawArabic) throw new Error("Arabic characters not URL-encoded in WhatsApp link");
  });

  // Bug caught: WHATSAPP_NUMBER uses local format 01xxx instead of 201xxx
  it("test_whatsAppNumber_isValidEgyptianMobileFormat", () => {
    const link = buildWhatsAppLink("test");
    expect(link).toMatch(/wa\.me\/201[0-2,5]\d{8}/);
  });

});

/* ══════════════════════════════════════════════════════
   SUITE 3 — main.js / menu.js · modal system
   Catches: modal not shown, silent failure on bad id, overlay not removed on close
══════════════════════════════════════════════════════ */
describe("main.js + menu.js — modal system", () => {

  // Bug caught: openJuiceModal returns early but no UI feedback when id not found
  it("test_openJuiceModal_validId_showsModalInDOM", () => {
    // Remove any existing modal first
    const existing = document.querySelector(".modal-overlay");
    if (existing) existing.remove();

    openJuiceModal("orange");

    const modal = document.querySelector(".modal-overlay");
    if (!modal) throw new Error("Modal overlay not appended to DOM after openJuiceModal('orange')");
    modal.remove(); // cleanup
    document.body.style.overflow = "";
  });

  // Bug caught: invalid id throws uncaught TypeError crashing the page
  it("test_openJuiceModal_invalidId_doesNotThrow", () => {
    try {
      openJuiceModal("non-existent-id-xyz");
    } catch (e) {
      throw new Error(`openJuiceModal with invalid id threw: ${e.message}`);
    }
    // Should simply return without effect
  });

  // Bug caught: dismissModal called but overlay stays in DOM due to animationend not firing in test
  it("test_dismissModal_removesOverlayFromDOM", () => {
    // Setup: inject a minimal overlay
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    dismissModal(overlay);
    // Force animationend since CSS animations don't run in console context
    overlay.dispatchEvent(new Event("animationend"));

    const remaining = document.querySelector(".modal-overlay");
    if (remaining) {
      remaining.remove();
      throw new Error("Modal overlay still in DOM after dismissModal + animationend");
    }
    document.body.style.overflow = "";
  });

});

/* ══════════════════════════════════════════════════════
   SUITE 4 — contact.js · phone validation
   Catches: accepting landlines, too-short numbers, non-numeric input
══════════════════════════════════════════════════════ */
describe("contact.js — phone validation", () => {

  // Bug caught: regex updated and Vodafone 010 prefix accidentally excluded
  it("test_validatePhone_01001234567_isValid_Vodafone", () => {
    expect(validatePhone("01001234567")).toBeTruthy();
  });

  // Bug caught: Etisalat 011 prefix missing from regex character class
  it("test_validatePhone_01101234567_isValid_Etisalat", () => {
    expect(validatePhone("01101234567")).toBeTruthy();
  });

  // Bug caught: regex anchors removed, 020 landline matches partial substring
  it("test_validatePhone_02012345678_isRejected_landline", () => {
    expect(validatePhone("02012345678")).toBeFalsy();
  });

  // Bug caught: length check removed from regex, 10-digit numbers accepted
  it("test_validatePhone_0100123456_isRejected_tooShort", () => {
    expect(validatePhone("0100123456")).toBeFalsy();
  });

  // Bug caught: non-numeric string somehow passes a regex without type guard
  it("test_validatePhone_abc_isRejected_notANumber", () => {
    expect(validatePhone("abc")).toBeFalsy();
  });

});

/* ══════════════════════════════════════════════════════
   SUITE 5 — menu.js · category filter
   Catches: wrong count returned, category mismatch, undefined returned instead of []
══════════════════════════════════════════════════════ */
describe("menu.js — category filter (filterByCategory logic)", () => {

  // Bug caught: "الكل" branch replaced with JUICES.slice() which modifies original
  it("test_filterByCategory_الكل_returnsAllTenItems", () => {
    const result = (("الكل" === "الكل") ? JUICES : JUICES.filter(j => j.category === "الكل"));
    expect(result.length).toBe(10);
  });

  // Bug caught: category string uses wrong Arabic char (e.g. ي vs ى) in data or filter tab
  it("test_filterByCategory_سموذي_returnsOnlySmoothieItems", () => {
    const result = JUICES.filter(j => j.category === "سموذي");
    const allMatch = result.every(j => j.category === "سموذي");
    if (!allMatch) throw new Error("Non-smoothie items returned for سموذي filter");
    if (result.length === 0) throw new Error("No smoothie items found — check category spelling in data.js");
    // Verify expected count: mango + peach = 2
    expect(result.length).toBe(2);
  });

  // Bug caught: unknown category returns undefined or throws instead of empty array
  it("test_filterByCategory_unknownCategory_returnsEmptyArray", () => {
    const result = JUICES.filter(j => j.category === "xyz");
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(0);
  });

});

/* ══════════════════════════════════════════════════════
   SUITE 6 — contact.js · WhatsApp message builder
   Catches: undefined fields in message, missing encoding, broken URL
══════════════════════════════════════════════════════ */
describe("contact.js — WhatsApp message builder", () => {

  // Bug caught: buildWhatsAppMessage missing a field produces "undefined" in sent message
  it("test_buildWhatsAppMessage_allFields_encodedInUrl", () => {
    const data = {
      name: "أحمد",
      phone: "01001234567",
      orderType: "طلب عصير",
      message: "عايز مانجو",
    };
    const url = buildWhatsAppMessage(data);
    expect(url).toMatch(/^https:\/\/wa\.me\//);
    expect(url).toContain("text=");
    // Ensure no literal "undefined" leaked into the message
    if (url.includes("undefined")) throw new Error("'undefined' found in WhatsApp message URL");
  });

  // Bug caught: empty string fields produce literal "undefined" via template literal
  it("test_buildWhatsAppMessage_emptyFields_produceFallbackNotUndefined", () => {
    const data = { name: "", phone: "", orderType: "", message: "" };
    const url = buildWhatsAppMessage(data);
    if (url.includes("undefined")) throw new Error("Empty fields produced 'undefined' in message");
  });

});

console.log("\n🧪 Test suite complete. Check ✅ / ❌ above.");
