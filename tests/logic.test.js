// Tes logika murni di index.html (tanggal, validasi, gabung impor, kunci kategori).
// Jalankan: node --test "tests/*.test.js"
// Skrip diambil langsung dari index.html, jadi tidak ada salinan logika yang bisa menyimpang.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load() {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const m = /<script>([\s\S]*?)<\/script>/.exec(html);
  assert.ok(m, 'skrip inline tidak ditemukan');
  // Buang pemanggilan init() di akhir: init menyentuh DOM, sedangkan yang diuji hanya fungsi murni.
  const code = m[1].replace(/\ninit\(\);\s*$/, '\n');
  assert.notEqual(code, m[1], 'pemanggilan init() di akhir skrip tidak ditemukan');
  const noop = () => {};
  const ctx = {
    window: { top: null, self: null },
    document: { documentElement: { style: {} }, getElementById: () => null, querySelector: () => null, addEventListener: noop },
    HTMLInputElement: { prototype: {} },
    HTMLSelectElement: { prototype: {} },
    localStorage: { getItem: () => null, setItem: noop },
    crypto: undefined,
    Map, Set, Date, Math, JSON, Object, Array, String, Number, RegExp,
  };
  ctx.window.top = ctx.window.self = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  return ctx;
}

const A = load();
const setLang = (l) => vm.runInContext('lang = ' + JSON.stringify(l), A);
const P = (s) => A.parseISO(s);
const N = (s) => A.dayNum(P(s));
const occ = (date, repeat, lowerIso) => A.toISO(A.occurrenceOnOrAfter(P(date), repeat, N(lowerIso)));

test('tahun kabisat dan jumlah hari', () => {
  assert.equal(A.isLeap(2000), true);
  assert.equal(A.isLeap(1900), false);
  assert.equal(A.isLeap(2100), false);
  assert.equal(A.isLeap(2024), true);
  assert.equal(A.daysInMonth(2024, 2), 29);
  assert.equal(A.daysInMonth(2025, 2), 28);
  assert.equal(A.daysInMonth(2025, 4), 30);
});

test('parseISO menolak tanggal yang bukan tanggal kalender', () => {
  assert.deepEqual({ ...P('2024-02-29') }, { y: 2024, m: 2, d: 29 });
  for (const bad of ['2025-02-29', '2025-13-01', '2025-00-10', '2025-04-31', '1899-12-31', '2201-01-01', '2025-1-1', '', null, undefined, 20250101]) {
    assert.equal(P(bad), null, String(bad));
  }
});

test('selisih hari tidak terpengaruh pergantian jam musim panas', () => {
  assert.equal(N('2026-03-30') - N('2026-03-28'), 2);
  assert.equal(N('2026-10-26') - N('2026-10-24'), 2);
  assert.equal(N('2025-01-01') - N('2024-01-01'), 366);
  assert.equal(A.toISO(A.fromDayNum(N('2024-02-29'))), '2024-02-29');
});

test('item bulanan tanggal 29 sampai 31 jatuh di hari terakhir bulan pendek', () => {
  assert.equal(occ('2025-01-31', 'monthly', '2025-02-01'), '2025-02-28');
  assert.equal(occ('2024-01-31', 'monthly', '2024-02-01'), '2024-02-29');
  assert.equal(occ('2025-01-31', 'monthly', '2025-04-01'), '2025-04-30');
  assert.equal(occ('2025-01-30', 'monthly', '2025-03-01'), '2025-03-30');
  assert.equal(occ('2025-01-31', 'monthly', '2025-02-28'), '2025-02-28'); // hari ini sendiri termasuk
  assert.equal(occ('2025-01-31', 'monthly', '2025-03-01'), '2025-03-31');
  assert.equal(occ('2025-01-15', 'monthly', '2025-12-16'), '2026-01-15'); // lintas tahun
});

test('item tahunan 29 Februari jatuh pada 28 Februari di tahun non kabisat', () => {
  assert.equal(occ('2000-02-29', 'yearly', '2025-01-01'), '2025-02-28');
  assert.equal(occ('2000-02-29', 'yearly', '2028-01-01'), '2028-02-29');
  assert.equal(occ('2000-02-29', 'yearly', '2025-03-01'), '2026-02-28');
  assert.equal(occ('2000-12-31', 'yearly', '2025-12-31'), '2025-12-31');
});

test('item sekali tidak pernah bergeser dan tanggal awal tetap dipakai', () => {
  assert.equal(occ('2020-05-05', 'none', '2026-01-01'), '2020-05-05');
  assert.equal(occ('2030-05-05', 'monthly', '2026-01-01'), '2030-05-05'); // anchor di masa depan
});

test('describe: selisih hari, terlewat, dan handled pada item berulang', () => {
  const tn = N('2026-12-21');
  const d = (ev) => A.describe(ev, tn);
  assert.equal(d({ date: '2026-12-21', repeat: 'none', handled: null }).diff, 0);
  assert.equal(d({ date: '2026-12-22', repeat: 'none', handled: null }).diff, 1);
  assert.equal(d({ date: '2026-12-18', repeat: 'none', handled: null }).diff, -3);
  // Item bulanan yang sudah ditangani bulan ini pindah ke bulan depan
  assert.equal(d({ date: '2026-01-21', repeat: 'monthly', handled: '2026-12-21' }).diff, 31);
  assert.equal(d({ date: '2026-01-21', repeat: 'monthly', handled: null }).diff, 0);
  // Item berulang tidak pernah "terlewat"
  assert.ok(d({ date: '2020-03-01', repeat: 'yearly', handled: null }).diff >= 0);
});

test('relText mengikuti bahasa aktif', () => {
  setLang('en');
  assert.equal(A.relText(0), 'Today');
  assert.equal(A.relText(1), 'Tomorrow');
  assert.equal(A.relText(12), '12 days left');
  setLang('id');
  assert.equal(A.relText(0), 'Hari ini');
  assert.equal(A.relText(1), 'Besok');
  assert.equal(A.relText(12), '12 hari lagi');
});

const ok = { id: 'a1', name: ' Pajak ', date: '2026-12-31', category: 'Tax', repeat: 'yearly', handled: null, archived: false };
test('validateEvent: item sah dirapikan, item rusak ditolak', () => {
  setLang('en');
  const v = A.validateEvent(ok);
  assert.equal(v.ok, true);
  assert.equal(v.ev.name, 'Pajak');
  const bad = (patch) => A.validateEvent({ ...ok, ...patch }).ok;
  assert.equal(bad({ id: 'a b' }), false);
  assert.equal(bad({ id: '' }), false);
  assert.equal(bad({ id: 'x'.repeat(65) }), false);
  assert.equal(bad({ name: '   ' }), false);
  assert.equal(bad({ name: 'x'.repeat(81) }), false);
  assert.equal(bad({ name: 'a\u0000b' }), false);
  assert.equal(bad({ date: '2026-02-30' }), false);
  assert.equal(bad({ repeat: 'weekly' }), false);
  assert.equal(bad({ category: 'x'.repeat(41) }), false);
  assert.equal(bad({ handled: '2026-13-01' }), false);
  assert.equal(bad({ archived: 'ya' }), false);
  assert.equal(A.validateEvent(null).ok, false);
  assert.equal(A.validateEvent([]).ok, false);
});

test('validateEvent: handled dikosongkan untuk item sekali, archived hanya untuk item sekali', () => {
  const once = A.validateEvent({ ...ok, repeat: 'none', handled: '2026-01-01', archived: true });
  assert.equal(once.ev.handled, null);
  assert.equal(once.ev.archived, true);
  const rep = A.validateEvent({ ...ok, repeat: 'monthly', archived: true });
  assert.equal(rep.ev.archived, false);
});

const ev = (id, name, date, extra) => ({ id, name, date, category: '', repeat: 'none', handled: null, archived: false, ...extra });
test('mergeEvents: baru, diperbarui, tidak berubah, dan dilewati', () => {
  const cur = [ev('a', 'Listrik', '2026-01-10'), ev('b', 'Air', '2026-01-11')];
  const inc = [
    ev('a', 'Listrik', '2026-01-10'),                    // sama persis
    ev('b', 'Air PDAM', '2026-01-11'),                    // id sama, isi beda: diperbarui
    ev('c', 'Internet', '2026-02-01'),                    // baru
    ev('d', 'listrik', '2026-01-10'),                     // id baru tapi nama (tanpa beda huruf), tanggal, pengulangan sama: dilewati
  ];
  const r = A.mergeEvents(cur, inc);
  assert.deepEqual([r.added, r.updated, r.same, r.dup], [1, 1, 1, 1]);
  assert.deepEqual(r.list.map((e) => e.id), ['a', 'b', 'c']);
  assert.equal(r.list[1].name, 'Air PDAM');
  assert.equal(cur.length, 2, 'data asal tidak boleh diubah');
});

test('mergeEvents: id seperti __proto__ tidak merusak penggabungan', () => {
  const r = A.mergeEvents([ev('__proto__', 'X', '2026-01-01')], [ev('__proto__', 'Y', '2026-01-02'), ev('constructor', 'Z', '2026-01-03')]);
  assert.deepEqual([r.added, r.updated], [1, 1]);
  assert.equal(r.list.length, 2);
});

test('mergeEvents: dua item mirip di dalam file yang sama hanya masuk satu', () => {
  const r = A.mergeEvents([], [ev('a', 'Sewa', '2026-05-01'), ev('b', 'SEWA', '2026-05-01')]);
  assert.deepEqual([r.added, r.dup], [1, 1]);
});

test('catKey: kategori rekomendasi satu kunci di kedua bahasa, kategori kustom apa adanya', () => {
  assert.equal(A.catKey('Document'), A.catKey('Dokumen'));
  assert.equal(A.catKey('Documents'), A.catKey('Dokumen')); // nama lama
  assert.equal(A.catKey('Hobi Saya'), 'hobi saya');
  assert.equal(A.catKey(''), '');
});
