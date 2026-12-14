### 2. File Lengkap: `admin.js`
```javascript
// ==========================================
// KONFIGURASI SUPABASE
// ==========================================
const SUPABASE_URL = "https://nwtpsdwpvrowweuxlkse.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jWbnBJFOZyPwmlGh2b4Fxw_1IsUfLLo";
const API_URL = "https://nwtpsdwpvrowweuxlkse.supabase.co/functions/v1/tryout-api";

// ==========================================
// VARIABEL DAN FUNGSI DASAR
// ==========================================
const $ = (id) => document.getElementById(id);

let supabaseClient = null;
let lastResults = [];

function msg(id, text, error = true) {
  const element = $(id);
  if (!element) return;
  element.textContent = text;
  element.style.color = error ? "#b91c1c" : "#166534";
}

function configOk() {
  return ![SUPABASE_URL, SUPABASE_ANON_KEY, API_URL].some((x) =>
    x.startsWith("GANTI_")
  );
}

// ==========================================
// FUNGSI MENGHUBUNGI EDGE FUNCTION SUPABASE
// ==========================================
async function api(action) {
  const {
    data: { session },
  } = await supabaseClient.auth.getSession();

  if (!session) {
    throw new Error("Sesi login berakhir. Silakan login kembali.");
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + session.access_token,
      apikey: SUPABASE_ANON_KEY,
    },
    body: JSON.stringify({ action }),
  });

  const data = await res.json().catch(() => ({
    error: "Respons server tidak valid.",
  }));

  if (!res.ok) {
    throw new Error(data.error || "Permintaan gagal.");
  }

  return data;
}

// ==========================================
// MEMBUAT KONEKSI SUPABASE
// ==========================================
if (!configOk()) {
  msg(
    "loginMsg",
    "Konfigurasi belum diisi. Periksa SUPABASE_URL, SUPABASE_ANON_KEY dan API_URL pada admin.js.",
    true
  );
} else {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}

// ==========================================
// LOGIN & LOGOUT GURU
// ==========================================
$("teacherLogin").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!supabaseClient) return;

  const btn = e.currentTarget.querySelector("button");
  btn.disabled = true;
  msg("loginMsg", "Memeriksa akun...", false);

  try {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: $("email").value.trim(),
      password: $("password").value,
    });

    if (error) throw error;

    $("loginPanel").classList.add("hidden");
    $("dashboard").classList.remove("hidden");

    await loadResults();
  } catch (err) {
    msg(
      "loginMsg",
      err.message || "Login gagal. Periksa email dan password guru.",
      true
    );
  } finally {
    btn.disabled = false;
  }
});

$("logout").addEventListener("click", async () => {
  await supabaseClient.auth.signOut();
  $("dashboard").classList.add("hidden");
  $("loginPanel").classList.remove("hidden");
});

$("refresh").addEventListener("click", loadResults);

// ==========================================
// NAVIGASI TAB
// ==========================================
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    document
      .querySelectorAll(".tab-content")
      .forEach((c) => c.classList.add("hidden"));

    btn.classList.add("active");
    const targetId = btn.getAttribute("data-tab");
    $(targetId).classList.remove("hidden");
  });
});

// ==========================================
// HELPER FORMAT
// ==========================================
function packageLabel(value) {
  const number = Number(value || 1);
  return `Paket ${number}`;
}

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("id-ID");
}

function formatDuration(seconds) {
  if (seconds == null) return "—";
  return `${Math.floor(seconds / 60)} mnt ${seconds % 60} dtk`;
}

function normalizeSchool(name) {
  return String(name || "TANPA NAMA SEKOLAH").trim().toUpperCase();
}

// ==========================================
// MEMUAT DATA & MENGISI FILTER SEKOLAH
// ==========================================
async function loadResults() {
  try {
    msg("resultsMsg", "Memuat data dari server...", false);
    const data = await api("list-results");
    lastResults = data.results || [];

    populateSchoolFilters();
    updateSummaryStats();
    renderRekapTable();
    renderStudentRankTable();
    renderSchoolRankTable();

    msg("resultsMsg", `Total ${lastResults.length} percobaan dimuat.`, false);
  } catch (err) {
    msg("resultsMsg", err.message || "Gagal memuat rekap.", true);
  }
}

function populateSchoolFilters() {
  const schools = [
    ...new Set(lastResults.map((r) => normalizeSchool(r.school))),
  ].sort();

  const selectRekap = $("filterSchoolRekap");
  const selectRank = $("filterSchoolRank");

  const prevRekap = selectRekap.value;
  const prevRank = selectRank.value;

  selectRekap.innerHTML = `<option value="ALL">Semua Sekolah (${schools.length} SD)</option>`;
  selectRank.innerHTML = `<option value="ALL">Tingkat Kecamatan (Semua SD)</option>`;

  schools.forEach((school) => {
    selectRekap.add(new Option(school, school));
    selectRank.add(new Option(school, school));
  });

  if (schools.includes(prevRekap)) selectRekap.value = prevRekap;
  if (schools.includes(prevRank)) selectRank.value = prevRank;
}

function updateSummaryStats() {
  const completed = lastResults.filter((r) => r.submitted_at !== null);
  const schools = new Set(completed.map((r) => normalizeSchool(r.school)));
  const scores = completed.map((r) => Number(r.score || 0));

  const avg =
    scores.length > 0
      ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)
      : 0;
  const max = scores.length > 0 ? Math.max(...scores) : 0;

  $("statTotalSelesai").textContent = completed.length;
  $("statTotalSekolah").textContent = schools.size;
  $("statRataRata").textContent = avg;
  $("statTertinggi").textContent = max;
}

// ==========================================
// TAB 1: RENDER REKAP NILAI SISWA
// ==========================================
function getFilteredRekap() {
  const schoolFilter = $("filterSchoolRekap").value;
  const paketFilter = $("filterPaketRekap").value;

  return lastResults.filter((r) => {
    const matchSchool =
      schoolFilter === "ALL" || normalizeSchool(r.school) === schoolFilter;
    const matchPaket =
      paketFilter === "ALL" || String(r.tryout_number || 1) === paketFilter;
    return matchSchool && matchPaket;
  });
}

function renderRekapTable() {
  const rows = getFilteredRekap();
  const tbody = $("resultsTable").querySelector("tbody");
  tbody.replaceChildren();

  rows.forEach((r, idx) => {
    const tr = document.createElement("tr");
    const statusBadge = r.submitted_at
      ? `<span class="badge badge-success">Selesai</span>`
      : `<span class="badge badge-warn">Belum selesai</span>`;

    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td><strong>${normalizeSchool(r.school)}</strong></td>
      <td>${r.student_name ?? "—"}</td>
      <td>${r.attendance_number ?? "—"}</td>
      <td>${packageLabel(r.tryout_number)}</td>
      <td><strong>${r.score ?? "—"}</strong></td>
      <td>${r.correct_count == null ? "—" : `${r.correct_count}/30`}</td>
      <td>${formatDate(r.started_at)}</td>
      <td>${formatDate(r.submitted_at)}</td>
      <td>${formatDuration(r.elapsed_seconds)}</td>
      <td>${statusBadge}</td>
    `;
    tbody.append(tr);
  });
}

$("filterSchoolRekap").addEventListener("change", renderRekapTable);
$("filterPaketRekap").addEventListener("change", renderRekapTable);

// ==========================================
// TAB 2: RENDER PERINGKAT SISWA (SD & KECAMATAN)
// ==========================================
function getStudentRanking() {
  const schoolFilter = $("filterSchoolRank").value;
  const paketFilter = $("filterPaketRank").value;

  return lastResults
    .filter((r) => r.submitted_at !== null)
    .filter(
      (r) =>
        schoolFilter === "ALL" || normalizeSchool(r.school) === schoolFilter
    )
    .filter(
      (r) =>
        paketFilter === "ALL" || String(r.tryout_number || 1) === paketFilter
    )
    .sort((a, b) => {
      const scoreDiff = (b.score ?? 0) - (a.score ?? 0);
      if (scoreDiff !== 0) return scoreDiff;
      return (a.elapsed_seconds ?? 999999) - (b.elapsed_seconds ?? 999999);
    });
}

function renderStudentRankTable() {
  const ranked = getStudentRanking();
  const tbody = $("studentRankTable").querySelector("tbody");
  tbody.replaceChildren();

  ranked.forEach((r, idx) => {
    const rank = idx + 1;
    let medal = `#${rank}`;
    if (rank === 1) medal = "🥇 1";
    if (rank === 2) medal = "🥈 2";
    if (rank === 3) medal = "🥉 3";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="rank-medal">${medal}</td>
      <td><strong>${r.student_name ?? "—"}</strong></td>
      <td>${normalizeSchool(r.school)}</td>
      <td>${r.attendance_number ?? "—"}</td>
      <td>${packageLabel(r.tryout_number)}</td>
      <td><strong>${r.score ?? 0}</strong></td>
      <td>${r.correct_count ?? 0}/30</td>
      <td>${formatDuration(r.elapsed_seconds)}</td>
    `;
    tbody.append(tr);
  });
}

$("filterSchoolRank").addEventListener("change", renderStudentRankTable);
$("filterPaketRank").addEventListener("change", renderStudentRankTable);

// ==========================================
// TAB 3: RENDER PERINGKAT SD DI KECAMATAN
// ==========================================
function getSchoolRanking() {
  const paketFilter = $("filterPaketSchool").value;

  const completed = lastResults.filter(
    (r) =>
      r.submitted_at !== null &&
(paketFilter === "ALL" || String(r.tryout_number || 1) === paketFilter)
);
const grouped = {};
completed.forEach((r) => {
const school = normalizeSchool(r.school);
const score = Number(r.score || 0);
if (!grouped[school]) {
grouped[school] = {
school,
count: 0,
totalScore: 0,
maxScore: score,
minScore: score,
};
}
grouped[school].count += 1;
grouped[school].totalScore += score;
if (score > grouped[school].maxScore) grouped[school].maxScore = score;
if (score < grouped[school].minScore) grouped[school].minScore = score;
});
return Object.values(grouped)
.map((item) => ({
...item,
avgScore: Number((item.totalScore / item.count).toFixed(2)),
}))
.sort((a, b) => b.avgScore - a.avgScore);
}
function renderSchoolRankTable() {
const rankedSchools = getSchoolRanking();
const tbody = $("schoolRankTable").querySelector("tbody");
tbody.replaceChildren();
rankedSchools.forEach((s, idx) => {
const rank = idx + 1;
let medal = #${rank};
if (rank === 1) medal = "🥇 1";
if (rank === 2) medal = "🥈 2";
if (rank === 3) medal = "🥉 3";
const tr = document.createElement("tr");
tr.innerHTML = `
${medal}
${s.school}
${s.count} siswa
${s.avgScore}
${s.maxScore}
${s.minScore}
`;
tbody.append(tr);
});
}
$("filterPaketSchool").addEventListener("change", renderSchoolRankTable);
// ==========================================
// FUNGSI EKSPOR CSV UNTUK MASING-MASING TAB
// ==========================================
function downloadCSV(filename, rows) {
const csv = rows
.map((row) =>
row
.map((value) => '"' + String(value ?? "").replaceAll('"', '""') + '"')
.join(",")
)
.join("\r\n");
const blob = new Blob(["\ufeff" + csv], {
type: "text/csv;charset=utf-8;",
});
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = filename;
a.click();
URL.revokeObjectURL(url);
}
// 1. Unduh CSV Rekap Nilai
$("csvRekap").addEventListener("click", () => {
const filtered = getFilteredRekap();
const schoolName = $("filterSchoolRekap")
.value.toLowerCase()
.replaceAll(" ", "-");
const rows = [
[
"No",
"Asal Sekolah",
"Nama Siswa",
"Nomor Absen",
"Paket Tryout",
"Nilai",
"Benar",
"Mulai",
"Selesai",
"Durasi (detik)",
"Status",
],
...filtered.map((r, i) => [
i + 1,
normalizeSchool(r.school),
r.student_name,
r.attendance_number,
packageLabel(r.tryout_number),
r.score ?? "",
r.correct_count ?? "",
r.started_at ?? "",
r.submitted_at ?? "",
r.elapsed_seconds ?? "",
r.submitted_at ? "Selesai" : "Belum selesai",
]),
];
downloadCSV(rekap-nilai-${schoolName}.csv, rows);
});
// 2. Unduh CSV Peringkat Siswa
$("csvRankStudent").addEventListener("click", () => {
const ranked = getStudentRanking();
const scope =
$("filterSchoolRank").value === "ALL"
? "kecamatan"
: $("filterSchoolRank").value.toLowerCase().replaceAll(" ", "-");
const rows = [
[
"Peringkat",
"Nama Siswa",
"Asal Sekolah",
"Nomor Absen",
"Paket Tryout",
"Nilai",
"Benar",
"Durasi Pengerjaan",
],
...ranked.map((r, i) => [
i + 1,
r.student_name,
normalizeSchool(r.school),
r.attendance_number,
packageLabel(r.tryout_number),
r.score ?? 0,
r.correct_count ?? 0,
formatDuration(r.elapsed_seconds),
]),
];
downloadCSV(peringkat-siswa-${scope}.csv, rows);
});
// 3. Unduh CSV Peringkat SD
$("csvRankSchool").addEventListener("click", () => {
const rankedSchools = getSchoolRanking();
const rows = [
[
"Peringkat SD",
"Nama Sekolah",
"Jumlah Siswa Selesai",
"Rata-Rata Nilai",
"Nilai Tertinggi",
"Nilai Terendah",
],
...rankedSchools.map((s, i) => [
i + 1,
s.school,
s.count,
s.avgScore,
s.maxScore,
s.minScore,
]),
];
downloadCSV("peringkat-sd-kecamatan.csv", rows);
});

---

### Langkah Pemasangan di GitHub
1. Buka repositori **`TRYOUT-TKA-KKG-KEC-SAYUNG-BAHASA-INDONESIA`** di GitHub Anda.
2. Buka file `admin.html`, klik ikon **Edit (pensil)**, ganti seluruh isinya dengan kode **File 1 (`admin.html`)** di atas, lalu klik **Commit changes**.
3. Lakukan hal yang sama untuk file `admin.js` dengan kode **File 2 (`admin.js`)** di atas.
4. Tunggu sekitar 1–2 menit hingga GitHub Pages selesai memperbarui halaman, lalu muat ulang (`Ctrl + Shift + R`) halaman admin Anda.

<FollowUp>
Setelah Anda mencobanya di GitHub Pages, beri tahu saya jika ada kendala tampilan atau jika Anda ingin menambahkan fitur lain seperti **kotak pencarian nama siswa** secara langsung.
</FollowUp>
