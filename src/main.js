
import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
<header class="topbar">
  <div class="brandmark">ក</div>
  <div>
    <h1>កម្មវិធីកែតម្រូវអក្សរខ្មែរ</h1>
    <p>KHMER SMART CORRECTOR</p>
  </div>
  <span class="pill">AI + វចនានុក្រម</span>
</header>

<main>
  <section class="intro">
    <div class="eyebrow">KHMER LANGUAGE ASSISTANT</div>
    <h2>សរសេរខ្មែរឱ្យបានត្រឹមត្រូវ និងច្បាស់លាស់</h2>
    <p>ពិនិត្យអក្ខរាវិរុទ្ធ វេយ្យាករណ៍ និងកែលម្អប្រយោគជាភាសាខ្មែរ។</p>
  </section>

  <section class="workspace">
    <div class="panel">
      <div class="panel-head">
        <label for="source">អត្ថបទដើម</label>
        <span id="sourceCount">0 តួអក្សរ</span>
      </div>
      <textarea id="source" placeholder="សូមបញ្ចូលអត្ថបទភាសាខ្មែរ..."></textarea>
      <div class="panel-foot">
        <button class="btn light" id="pasteBtn">បិទភ្ជាប់</button>
        <button class="btn light" id="clearBtn">សម្អាត</button>
      </div>
    </div>

    <div class="actions">
      <label class="check">
        <input type="checkbox" id="formal" checked>
        កែជាភាសាផ្លូវការ
      </label>
      <button class="btn primary" id="correctBtn">✦ កែតម្រូវអត្ថបទ</button>
      <div class="hint">ប្រើ AI និងបញ្ជីពាក្យខ្មែរ</div>
    </div>

    <div class="panel result-panel">
      <div class="panel-head">
        <label>អត្ថបទក្រោយពេលកែ</label>
        <span id="resultStatus">រង់ចាំអត្ថបទ</span>
      </div>
      <div id="result" class="result">អត្ថបទដែលបានកែតម្រូវនឹងបង្ហាញនៅទីនេះ...</div>
      <div class="panel-foot">
        <button class="btn light" id="copyBtn">ចម្លងអត្ថបទ</button>
        <button class="btn light" id="downloadBtn">ទាញយក TXT</button>
        <button class="btn light" id="replaceBtn">យកលទ្ធផលទៅអត្ថបទដើម</button>
      </div>
    </div>
  </section>

  <section class="details">
    <div>
      <b>01 · អក្ខរាវិរុទ្ធ</b>
      <p>ស្វែងរកពាក្យដែលអាចសរសេរខុស និងផ្ដល់យោបល់កែតម្រូវ។</p>
    </div>
    <div>
      <b>02 · វេយ្យាករណ៍</b>
      <p>ពិនិត្យរចនាសម្ព័ន្ធប្រយោគ និងការប្រើពាក្យ។</p>
    </div>
    <div>
      <b>03 · ឯកសារផ្លូវការ</b>
      <p>ជួយកែលម្អលិខិត របាយការណ៍ និងសេចក្ដីជូនដំណឹង។</p>
    </div>
  </section>

  <footer>
    Khmer Smart Corrector · កំណែ 1.0
  </footer>
</main>
`;

const $ = (id) => document.getElementById(id);
const source = $("source");
const result = $("result");
let lastCorrected = "";

source.addEventListener("input", () => {
  $("sourceCount").textContent = `${source.value.length} តួអក្សរ`;
});

$("clearBtn").onclick = () => {
  source.value = "";
  source.dispatchEvent(new Event("input"));
  source.focus();
};

$("pasteBtn").onclick = async () => {
  try {
    source.value = await navigator.clipboard.readText();
    source.dispatchEvent(new Event("input"));
  } catch {
    alert("សូមចុចក្នុងប្រអប់អត្ថបទ រួចជ្រើសរើស Paste។");
  }
};

$("correctBtn").onclick = async () => {
  const text = source.value.trim();

  if (!text) {
    alert("សូមបញ្ចូលអត្ថបទជាមុនសិន។");
    return;
  }

  const btn = $("correctBtn");
  btn.disabled = true;
  btn.textContent = "កំពុងពិនិត្យ...";
  $("resultStatus").textContent = "កំពុងដំណើរការ";
  result.textContent = "សូមរង់ចាំបន្តិច...";

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL || ""}/api/correct`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          formal: $("formal").checked
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "មិនអាចកែតម្រូវបានទេ");
    }

    lastCorrected = data.corrected || "";
    result.textContent = lastCorrected || "មិនទាន់មានលទ្ធផល";
    $("resultStatus").textContent = data.engine || "បានកែរួចរាល់";

  } catch (error) {
    result.textContent = "មានបញ្ហាក្នុងការកែតម្រូវ៖ " + error.message;
    $("resultStatus").textContent = "មានបញ្ហា";
  } finally {
    btn.disabled = false;
    btn.textContent = "✦ កែតម្រូវអត្ថបទ";
  }
};

$("copyBtn").onclick = async () => {
  if (!lastCorrected) {
    alert("មិនទាន់មានអត្ថបទដែលបានកែទេ។");
    return;
  }

  await navigator.clipboard.writeText(lastCorrected);
  $("copyBtn").textContent = "បានចម្លង ✓";
};

$("downloadBtn").onclick = () => {
  if (!lastCorrected) {
    alert("មិនទាន់មានអត្ថបទដែលបានកែទេ។");
    return;
  }

  const blob = new Blob(["\uFEFF" + lastCorrected], {
    type: "text/plain;charset=utf-8"
  });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "khmer-corrected.txt";
  a.click();
  URL.revokeObjectURL(a.href);
};

$("replaceBtn").onclick = () => {
  if (lastCorrected) {
    source.value = lastCorrected;
    source.dispatchEvent(new Event("input"));
  }
};
