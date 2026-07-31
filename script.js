const SHEET_ID = "1dEoz6UNfQjZiqt7yX5EPKyw6VYWenbo3P4VwnQo9dQw";
const SHEET_GID = "602003085";
const sheetUrl = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${SHEET_GID}`;

const portfolioList = document.getElementById("portfolio-list");
const status = document.getElementById("status");
const metadata = document.getElementById("portfolio-meta");
const errorMessage = document.getElementById("error-message");

function cellValue(cell) {
  return cell?.v ?? "";
}

function setStatus(label, state) {
  status.textContent = label;
  status.className = `status ${state}`;
}

function parseGoogleResponse(responseText) {
  const start = responseText.indexOf("{");
  const end = responseText.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("Google Sheets returned an unexpected response.");
  return JSON.parse(responseText.slice(start, end + 1));
}

function displayPortfolio(table) {
  const headers = table.cols.map((column) => column.label.trim());
  const rows = table.rows.map((row) => Object.fromEntries(headers.map((header, index) => [header, cellValue(row.c[index])])))
    .filter((row) => row.Ticker);

  if (!rows.length) throw new Error("No portfolio rows were found in the worksheet.");

  portfolioList.innerHTML = rows.map((stock) => {
    const weight = Number(stock["Portfolio Weight %"]) || 0;
    const marketCap = Number(stock["Market Cap"]);
    const marketCapLabel = Number.isFinite(marketCap) ? `$${(marketCap / 1e9).toFixed(1)}B market cap` : "Market cap unavailable";
    return `<article class="stock"><div class="stock-header"><div><h2 class="ticker">${stock.Ticker}</h2><p class="company">${stock.Company || "—"}</p></div><p class="weight">${weight}%</p></div><div class="bar"><span style="width:${Math.min(weight, 100)}%"></span></div><div class="stock-footer"><span>${stock.Recommendation || "Strong buy"}</span><span>${marketCapLabel}</span></div></article>`;
  }).join("");

  const date = rows[0]["Date Updated"] || "today";
  metadata.textContent = `${rows.length} stocks · Last updated ${date}`;
  setStatus("Live", "ready");
}

async function loadPortfolio() {
  try {
    const response = await fetch(sheetUrl);
    if (!response.ok) throw new Error("The Google Sheet could not be reached.");
    displayPortfolio(parseGoogleResponse(await response.text()).table);
  } catch (error) {
    setStatus("Unavailable", "error");
    errorMessage.hidden = false;
    errorMessage.textContent = "Portfolio data is not publicly available yet. In Google Sheets, set Sharing to ‘Anyone with the link — Viewer’, then refresh this page.";
    console.error(error);
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
loadPortfolio();
