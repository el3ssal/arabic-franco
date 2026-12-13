// Behavioral tests for the converter logic inline in docs/index.html.
// The pure functions are extracted between stable markers and run in a vm,
// so no DOM is needed and the shipped page stays zero-dependency.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import assert from "node:assert";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "docs/index.html"), "utf8");
function sliceBetween(start, end) {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a);
  assert.ok(a !== -1 && b > a, `markers not found: ${start} .. ${end}`);
  return html.slice(a, b);
}
const ctx = vm.createContext({ console });
vm.runInContext(
  sliceBetween("const arToFrancoDict", "function updateStats") +
    sliceBetween("function detectLanguage", "function runConversion") +
    ";globalThis.__x = { convertArabicToFranco, convertFrancoToArabic, detectLanguage };",
  ctx,
);
const { convertArabicToFranco, convertFrancoToArabic, detectLanguage } = ctx.__x;

// Dictionary words and full phrases (Egyptian dialect).
assert.strictEqual(convertArabicToFranco("ازيك عامل ايه؟"), "ezayak 3amel eh?");
assert.strictEqual(convertArabicToFranco("الحمد لله تمام"), "el7amd lellah tamam");
assert.strictEqual(convertArabicToFranco("شكرا يا صاحبي"), "shokran ya sa7by");
// Letter-by-letter fallback + definite-article prefix for unknown words.
assert.strictEqual(convertArabicToFranco("المدرسة كبيرة"), "elmdrsa kbyra");
// Latin/digit tokens and empty input pass through untouched.
assert.strictEqual(convertArabicToFranco("hello 123"), "hello 123");
assert.strictEqual(convertArabicToFranco(""), "");

assert.strictEqual(convertFrancoToArabic("ezayak 3amel eh?"), "إزيك عامل إيه؟");
assert.strictEqual(convertFrancoToArabic("el7amd lellah tamam"), "الحمد لله تمام");
assert.strictEqual(convertFrancoToArabic("shokran ya sa7by"), "شكراً يا صاحبي");
// Pure numbers and already-Arabic tokens are left alone.
assert.strictEqual(convertFrancoToArabic("123"), "123");
assert.strictEqual(convertFrancoToArabic("أنا"), "أنا");
assert.strictEqual(convertFrancoToArabic(""), "");

// Round trip on a dictionary-covered sentence.
const sentence = "أنا عايز أروح بكرة";
assert.strictEqual(convertFrancoToArabic(convertArabicToFranco(sentence)), sentence);

// Language detection drives the conversion direction.
assert.strictEqual(detectLanguage("أنا"), true);
assert.strictEqual(detectLanguage("ana"), false);
assert.strictEqual(detectLanguage("123"), null);
assert.strictEqual(detectLanguage(""), null);

console.log("converter tests OK");
