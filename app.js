const CATEGORY_META = {
  specialized_or_opaque_term: {
    zh: "專科／不透明術語",
    en: "Specialized / Opaque Term",
    color: "#1D4E6E"
  },
  single_equivalence: {
    zh: "單一對等詞",
    en: "Single Equivalence",
    color: "#3D6B52"
  },
  polysemous_domain_split: {
    zh: "多義跨域分化",
    en: "Polysemous Domain Split",
    color: "#B84A39"
  },
  synonymous_variants: {
    zh: "同義變體",
    en: "Synonymous Variants",
    color: "#9A671F"
  },
  cross_pos_shift: {
    zh: "跨詞性對應",
    en: "Cross-POS Shift",
    color: "#6B4678"
  }
};

const I18N = {
  zh: {
    site_title: "英漢雙語術語詞典語料庫",
    site_subtitle: "General & Specialized English–Traditional Chinese Terminology Dataset Explorer",
    nav_explorer: "詞典卡片檢索",
    nav_analytics: "互動數據圖表",
    nav_report: "學習反思報告",
    nav_codebook: "分類規範與 AI 聲明",
    kpi_total: "語料總詞條數",
    kpi_total_note: "100% 術語單位 (term)",
    kpi_checked: "人工抽查已核對",
    kpi_checked_note: "Seed 20261129 · 抽查準確率 100%",
    kpi_avg_eq: "平均中文譯名數",
    kpi_avg_eq_note: "以全形分號「；」切分計算",
    kpi_filtered: "目前篩選顯示",
    kpi_filtered_note: "點擊圖表或篩選器即時連動",
    search_placeholder: "搜尋英文詞條、中文譯名或 ID（例如：threshold, 氟化物, 21347214）...",
    opt_all_checked: "全部核對狀態",
    opt_checked_yes: "已人工抽查 (yes)",
    opt_checked_no: "未抽查 (no)",
    opt_all_eq: "全部譯名數量",
    opt_eq_1: "單一譯名 (1 個)",
    opt_eq_2_3: "雙／三譯名 (2–3 個)",
    opt_eq_4_plus: "高度多義 (4 個以上)",
    sort_default: "預設語料順序",
    sort_alpha_asc: "英文詞頭 A → Z",
    sort_alpha_desc: "英文詞頭 Z → A",
    sort_eq_desc: "中文譯名數量（多 → 少）",
    btn_reset: "重設篩選",
    btn_export: "匯出篩選 CSV",
    btn_clear_all: "清除所有條件",
    btn_prev: "← 上一頁",
    btn_next: "下一頁 →",
    chart_section_title: "語料結構多維視覺化分析",
    chart_section_desc: "點擊任一圖表中的長條或區塊，即可直接篩選語料並跳轉檢視對應的雙語詞典卡片。",
    chart1_title: "1. 五大翻譯對應類別分佈",
    chart1_desc: "顯示語料在五種語義與詞性對應類型中的詞條數量分佈。",
    chart2_title: "2. 中文譯名數量分佈（一詞多譯程度）",
    chart2_desc: "統計每筆英文詞條對應的中文譯名個數（以全形分號「；」分隔）。",
    chart3_title: "3. 各類別人工抽查覆蓋率（Human-Checked 堆疊分佈）",
    chart3_desc: "對比各翻譯類別中已人工核對（yes）與未抽查（no）的筆數結構。"
  },
  en: {
    site_title: "Bilingual Lexicon Explorer",
    site_subtitle: "General & Specialized English–Traditional Chinese Terminology Dataset Explorer",
    nav_explorer: "Lexicon Cards",
    nav_analytics: "Interactive Charts",
    nav_report: "Learning Report",
    nav_codebook: "Codebook & AI Note",
    kpi_total: "Total Entries",
    kpi_total_note: "100% term-level entries",
    kpi_checked: "Manually Audited",
    kpi_checked_note: "Seed 20261129 · 100% Verified",
    kpi_avg_eq: "Avg. Equivalents",
    kpi_avg_eq_note: "Split by full-width semicolon (；)",
    kpi_filtered: "Matching Entries",
    kpi_filtered_note: "Synced with filters & chart clicks",
    search_placeholder: "Search English term, Chinese rendering, or ID (e.g., threshold, 氟化物, 21347214)...",
    opt_all_checked: "All Audit Statuses",
    opt_checked_yes: "Human-Checked (yes)",
    opt_checked_no: "Unchecked (no)",
    opt_all_eq: "All Sense Counts",
    opt_eq_1: "Single Rendering (1)",
    opt_eq_2_3: "2–3 Renderings",
    opt_eq_4_plus: "4+ Renderings",
    sort_default: "Default Corpus Order",
    sort_alpha_asc: "Headword A → Z",
    sort_alpha_desc: "Headword Z → A",
    sort_eq_desc: "Equivalent Count (High → Low)",
    btn_reset: "Reset Filters",
    btn_export: "Export Filtered CSV",
    btn_clear_all: "Clear All",
    btn_prev: "← Prev",
    btn_next: "Next →",
    chart_section_title: "Multidimensional Corpus Visualization",
    chart_section_desc: "Click any bar in the charts below to filter matching entries and jump directly to the Lexicon Cards view.",
    chart1_title: "1. Distribution Across 5 Translation Roles",
    chart1_desc: "Entry counts across semantic and part-of-speech correspondence categories.",
    chart2_title: "2. Number of Chinese Equivalents per Entry",
    chart2_desc: "Count of Traditional Chinese equivalents split by full-width semicolon (；).",
    chart3_title: "3. Human-Checked Coverage by Category",
    chart3_desc: "Stacked comparison of manually verified (yes) vs. unchecked (no) entries per category."
  }
};

const PAGE_SIZE = 24;

let corpusData = [];
let filteredData = [];
let currentPage = 1;
let currentLang = "zh";
let charts = {};

function splitEquivalents(targetText) {
  if (!targetText || typeof targetText !== "string") return [];
  return targetText
    .split("；")
    .map((s) => s.trim())
    .filter(Boolean);
}

function extractId(sourceStr) {
  if (!sourceStr) return "";
  const match = sourceStr.match(/ID\s+(\d+)/i);
  return match ? match[1] : "";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCategoryLabel(catKey) {
  const meta = CATEGORY_META[catKey];
  if (!meta) return catKey || "Uncategorized";
  return `${meta[currentLang]} (${catKey})`;
}

function populateCategoryOptions() {
  const select = document.getElementById("categoryFilter");
  if (!select) return;
  const previousValue = select.value || "all";

  const counts = {};
  Object.keys(CATEGORY_META).forEach((k) => {
    counts[k] = 0;
  });
  corpusData.forEach((item) => {
    if (counts[item.category] !== undefined) {
      counts[item.category] += 1;
    }
  });

  const allText =
    currentLang === "zh"
      ? `全部分類 (${corpusData.length})`
      : `All Categories (${corpusData.length})`;

  select.innerHTML = `<option value="all">${escapeHtml(allText)}</option>`;
  Object.entries(CATEGORY_META).forEach(([key, meta]) => {
    const label =
      currentLang === "zh"
        ? `${meta.zh} (${counts[key] ?? 0})`
        : `${meta.en} (${counts[key] ?? 0})`;
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = label;
    select.appendChild(opt);
  });

  select.value = counts[previousValue] !== undefined ? previousValue : "all";
}

function updateKpis() {
  const total = corpusData.length;
  const checkedCount = corpusData.filter((d) => d.human_checked === "yes").length;
  const checkedPct = total > 0 ? ((checkedCount / total) * 100).toFixed(1) : "0.0";

  const totalEq = corpusData.reduce(
    (sum, item) => sum + Math.max(1, splitEquivalents(item.target_text).length),
    0
  );
  const avgEq = total > 0 ? (totalEq / total).toFixed(2) : "0.00";

  const kpiTotal = document.getElementById("kpiTotal");
  const kpiChecked = document.getElementById("kpiChecked");
  const kpiAvgEq = document.getElementById("kpiAvgEq");
  const kpiFiltered = document.getElementById("kpiFiltered");

  if (kpiTotal) kpiTotal.textContent = String(total);
  if (kpiChecked) kpiChecked.textContent = `${checkedCount} (${checkedPct}%)`;
  if (kpiAvgEq) kpiAvgEq.textContent = avgEq;
  if (kpiFiltered) kpiFiltered.textContent = String(filteredData.length);
}

function applyFilters(resetPage = true) {
  const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const catVal = document.getElementById("categoryFilter")?.value || "all";
  const checkedVal = document.getElementById("checkedFilter")?.value || "all";
  const eqVal = document.getElementById("eqCountFilter")?.value || "all";
  const sortVal = document.getElementById("sortSelect")?.value || "default";

  filteredData = corpusData.filter((item) => {
    const sourceText = (item.source_text || "").toLowerCase();
    const targetText = (item.target_text || "").toLowerCase();
    const sourceMeta = (item.source || "").toLowerCase();
    const eqCount = splitEquivalents(item.target_text).length;

    const matchesQuery =
      !query ||
      sourceText.includes(query) ||
      targetText.includes(query) ||
      sourceMeta.includes(query);

    const matchesCat = catVal === "all" || item.category === catVal;
    const matchesChecked = checkedVal === "all" || item.human_checked === checkedVal;

    let matchesEq = true;
    if (eqVal === "1") matchesEq = eqCount === 1;
    else if (eqVal === "2-3") matchesEq = eqCount >= 2 && eqCount <= 3;
    else if (eqVal === "4+") matchesEq = eqCount >= 4;

    return matchesQuery && matchesCat && matchesChecked && matchesEq;
  });

  if (sortVal === "alpha_asc") {
    filteredData.sort((a, b) => (a.source_text || "").localeCompare(b.source_text || ""));
  } else if (sortVal === "alpha_desc") {
    filteredData.sort((a, b) => (b.source_text || "").localeCompare(a.source_text || ""));
  } else if (sortVal === "eq_desc") {
    filteredData.sort(
      (a, b) =>
        splitEquivalents(b.target_text).length - splitEquivalents(a.target_text).length ||
        (a.source_text || "").localeCompare(b.source_text || "")
    );
  }

  if (resetPage) currentPage = 1;
  renderActiveFilterBanner(query, catVal, checkedVal, eqVal);
  updateKpis();
  renderCards();
}

function renderActiveFilterBanner(query, catVal, checkedVal, eqVal) {
  const notice = document.getElementById("activeFilterNotice");
  const noticeText = document.getElementById("activeFilterText");
  if (!notice || !noticeText) return;

  const activeParts = [];
  if (query) activeParts.push(currentLang === "zh" ? `關鍵字：「${query}」` : `Query: "${query}"`);
  if (catVal !== "all") {
    activeParts.push(
      currentLang === "zh" ? `類別：${getCategoryLabel(catVal)}` : `Role: ${getCategoryLabel(catVal)}`
    );
  }
  if (checkedVal !== "all") {
    activeParts.push(
      currentLang === "zh" ? `人工抽查：${checkedVal}` : `Human-Checked: ${checkedVal}`
    );
  }
  if (eqVal !== "all") {
    activeParts.push(currentLang === "zh" ? `譯名數：${eqVal}` : `Senses: ${eqVal}`);
  }

  if (activeParts.length === 0) {
    notice.classList.add("hidden");
    noticeText.textContent = "";
  } else {
    notice.classList.remove("hidden");
    const prefix = currentLang === "zh" ? "目前篩選條件：" : "Active Filters: ";
    noticeText.textContent = `${prefix}${activeParts.join(" · ")} (${filteredData.length})`;
  }
}

function renderCards() {
  const grid = document.getElementById("cardsGrid");
  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  const pageInfo = document.getElementById("pageInfo");
  if (!grid) return;

  const totalPages = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredData.slice(startIdx, startIdx + PAGE_SIZE);

  if (pageItems.length === 0) {
    grid.innerHTML = `<div class="prose-card"><p>${
      currentLang === "zh"
        ? "找不到符合目前篩選條件的詞條，請嘗試調整關鍵字或重設篩選。"
        : "No entries match your current filters. Try clearing or adjusting your search criteria."
    }</p></div>`;
  } else {
    grid.innerHTML = pageItems
      .map((item) => {
        const eqs = splitEquivalents(item.target_text);
        const pillsHtml = eqs
          .map(
            (eq, idx) =>
              `<span class="eq-pill"><span class="eq-index">${idx + 1}.</span>${escapeHtml(eq)}</span>`
          )
          .join("");

        const isChecked = item.human_checked === "yes";
        const badgeClass = isChecked ? "verified-yes" : "verified-no";
        const badgeText = isChecked
          ? currentLang === "zh"
            ? "已抽查 ✓"
            : "Checked ✓"
          : currentLang === "zh"
          ? "未抽查"
          : "Unchecked";

        const entryId = extractId(item.source);
        const idText = entryId ? `ID #${escapeHtml(entryId)}` : "";

        return `
          <article class="lex-card" data-cat="${escapeHtml(item.category || "")}">
            <div>
              <div class="card-top">
                <span class="entry-id">${idText}</span>
                <span class="verified-badge ${badgeClass}">${badgeText}</span>
              </div>
              <h3 class="headword">${escapeHtml(item.source_text)}</h3>
              <div class="equivalents-list">${pillsHtml}</div>
            </div>
            <div class="card-footer">
              <span class="cat-tag">${escapeHtml(getCategoryLabel(item.category))}</span>
              <span class="source-meta">${escapeHtml(item.source || "")}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  if (pageInfo) {
    pageInfo.textContent =
      currentLang === "zh"
        ? `第 ${currentPage} / ${totalPages} 頁（共 ${filteredData.length} 筆）`
        : `Page ${currentPage} of ${totalPages} (${filteredData.length} entries)`;
  }
  if (prevBtn) prevBtn.disabled = currentPage <= 1;
  if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });

  if (tabName === "analytics") {
    renderCharts();
  }
}

function jumpToExplorerWithFilter({ category = "all", eqCount = "all" }) {
  const catEl = document.getElementById("categoryFilter");
  const eqEl = document.getElementById("eqCountFilter");
  if (catEl) catEl.value = category;
  if (eqEl) eqEl.value = eqCount;
  applyFilters(true);
  switchTab("explorer");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function destroyCharts() {
  Object.values(charts).forEach((chart) => {
    if (chart && typeof chart.destroy === "function") {
      chart.destroy();
    }
  });
  charts = {};
}

function renderCharts() {
  if (typeof Chart === "undefined") return;
  destroyCharts();

  const catKeys = Object.keys(CATEGORY_META);
  const catLabels = catKeys.map((k) => CATEGORY_META[k][currentLang]);
  const catColors = catKeys.map((k) => CATEGORY_META[k].color);
  const catCounts = catKeys.map(
    (k) => corpusData.filter((item) => item.category === k).length
  );

  // Chart 1: Category Distribution
  const ctx1 = document.getElementById("categoryChart");
  if (ctx1) {
    charts.category = new Chart(ctx1, {
      type: "bar",
      data: {
        labels: catLabels,
        datasets: [
          {
            label: currentLang === "zh" ? "詞條數量" : "Entries",
            data: catCounts,
            backgroundColor: catColors,
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        onClick: (_event, elements) => {
          if (elements && elements.length > 0) {
            const idx = elements[0].index;
            jumpToExplorerWithFilter({ category: catKeys[idx], eqCount: "all" });
          }
        }
      }
    });
  }

  // Chart 2: Equivalent Count Buckets (1, 2-3, 4+)
  const buckets = ["1", "2-3", "4+"];
  const bucketLabels =
    currentLang === "zh"
      ? ["單一譯名 (1)", "雙／三譯名 (2–3)", "高度多義 (4+)"]
      : ["Single (1)", "2–3 Senses", "4+ Senses"];

  const bucketCounts = buckets.map((b) => {
    return corpusData.filter((item) => {
      const n = splitEquivalents(item.target_text).length;
      if (b === "1") return n === 1;
      if (b === "2-3") return n >= 2 && n <= 3;
      return n >= 4;
    }).length;
  });

  const ctx2 = document.getElementById("equivalentsChart");
  if (ctx2) {
    charts.equivalents = new Chart(ctx2, {
      type: "bar",
      data: {
        labels: bucketLabels,
        datasets: [
          {
            label: currentLang === "zh" ? "詞條數量" : "Entries",
            data: bucketCounts,
            backgroundColor: ["#3D6B52", "#9A671F", "#B84A39"],
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        onClick: (_event, elements) => {
          if (elements && elements.length > 0) {
            const idx = elements[0].index;
            jumpToExplorerWithFilter({ category: "all", eqCount: buckets[idx] });
          }
        }
      }
    });
  }

  // Chart 3: Stacked Human-Checked vs Unchecked by Category
  const checkedYes = catKeys.map(
    (k) => corpusData.filter((d) => d.category === k && d.human_checked === "yes").length
  );
  const checkedNo = catKeys.map(
    (k) => corpusData.filter((d) => d.category === k && d.human_checked !== "yes").length
  );

  const ctx3 = document.getElementById("checkedChart");
  if (ctx3) {
    charts.checked = new Chart(ctx3, {
      type: "bar",
      data: {
        labels: catLabels,
        datasets: [
          {
            label: currentLang === "zh" ? "已人工抽查 (yes)" : "Human-Checked (yes)",
            data: checkedYes,
            backgroundColor: "#3D6B52",
            borderRadius: 4
          },
          {
            label: currentLang === "zh" ? "未抽查 (no)" : "Unchecked (no)",
            data: checkedNo,
            backgroundColor: "#CFC6B4",
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { stacked: true },
          y: { stacked: true }
        }
      }
    });
  }
}

function exportFilteredCsv() {
  const headers = [
    "source_text",
    "target_text",
    "equivalent_count",
    "category",
    "human_checked",
    "unit",
    "source"
  ];

  const rows = filteredData.map((item) => {
    const eqCount = splitEquivalents(item.target_text).length;
    const values = [
      item.source_text || "",
      item.target_text || "",
      eqCount,
      item.category || "",
      item.human_checked || "no",
      item.unit || "term",
      item.source || ""
    ];
    return values
      .map((v) => `"${String(v).replaceAll('"', '""')}"`)
      .join(",");
  });

  const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `bilingual_lexicon_filtered_${filteredData.length}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "zh";
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";

  const pillZh = document.getElementById("pill-zh");
  const pillEn = document.getElementById("pill-en");
  if (pillZh) pillZh.classList.toggle("active", currentLang === "zh");
  if (pillEn) pillEn.classList.toggle("active", currentLang === "en");

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  const searchInput = document.getElementById("searchInput");
  if (searchInput && dict.search_placeholder) {
    searchInput.placeholder = dict.search_placeholder;
  }

  populateCategoryOptions();
  applyFilters(false);

  const analyticsActive = document.getElementById("tab-analytics")?.classList.contains("active");
  if (analyticsActive) {
    renderCharts();
  }
}

function resetAllFilters() {
  const searchInput = document.getElementById("searchInput");
  const catFilter = document.getElementById("categoryFilter");
  const checkedFilter = document.getElementById("checkedFilter");
  const eqFilter = document.getElementById("eqCountFilter");
  const sortSelect = document.getElementById("sortSelect");

  if (searchInput) searchInput.value = "";
  if (catFilter) catFilter.value = "all";
  if (checkedFilter) checkedFilter.value = "all";
  if (eqFilter) eqFilter.value = "all";
  if (sortSelect) sortSelect.value = "default";

  applyFilters(true);
}

function bindEvents() {
  document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    applyLanguage(currentLang === "zh" ? "en" : "zh");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab) switchTab(btn.dataset.tab);
    });
  });

  document.getElementById("searchInput")?.addEventListener("input", () => applyFilters(true));
  document.getElementById("categoryFilter")?.addEventListener("change", () => applyFilters(true));
  document.getElementById("checkedFilter")?.addEventListener("change", () => applyFilters(true));
  document.getElementById("eqCountFilter")?.addEventListener("change", () => applyFilters(true));
  document.getElementById("sortSelect")?.addEventListener("change", () => applyFilters(true));

  document.getElementById("resetFiltersBtn")?.addEventListener("click", resetAllFilters);
  document.getElementById("clearNoticeBtn")?.addEventListener("click", resetAllFilters);
  document.getElementById("exportCsvBtn")?.addEventListener("click", exportFilteredCsv);

  document.getElementById("prevPageBtn")?.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderCards();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  document.getElementById("nextPageBtn")?.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));
    if (currentPage < totalPages) {
      currentPage += 1;
      renderCards();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

async function initApp() {
  bindEvents();
  try {
    const response = await fetch("corpus_500.json", { cache: "no-store" });//corpus_500.json
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while loading corpus_500.json`);//corpus_500.json
    }
    const data = await response.json();
    corpusData = Array.isArray(data) ? data : [];
    filteredData = [...corpusData];
    populateCategoryOptions();
    applyLanguage(currentLang);
  } catch (err) {
    console.error("Failed to load corpus_500.json:", err);
    const grid = document.getElementById("cardsGrid");
    if (grid) {
      grid.innerHTML = `<div class="prose-card"><p>無法載入 <code>corpus_500.json</code>（請確認檔案存在於同一資料夾並透過本機伺服器或 GitHub Pages 瀏覽）：${escapeHtml(
        err.message
      )}</p></div>`;
    }
  }
}

document.addEventListener("DOMContentLoaded", initApp);