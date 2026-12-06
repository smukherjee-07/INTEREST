<a id="readme-top"></a>

<div align="center">

# INTEREST<span>.</span>

### Make every unit of time count.

*An immersive interest and wealth explorer — precise maths, cinematic scroll, live currencies.*

<br />

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4.1-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
![No Framework](https://img.shields.io/badge/Framework-None-374151?style=flat-square)
![No Backend](https://img.shields.io/badge/Backend-None-0F766E?style=flat-square)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

<br />

[**Features**](#-features) &nbsp;·&nbsp;
[**The Maths**](#-the-maths) &nbsp;·&nbsp;
[**Architecture**](#-architecture) &nbsp;·&nbsp;
[**Getting Started**](#-getting-started) &nbsp;·&nbsp;
[**Limitations**](#-limitations)

</div>

<br />

<details>
  <summary><b>📑 Table of Contents</b></summary>
  <ol>
    <li><a href="#-about-the-project">About the Project</a></li>
    <li><a href="#-features">Features</a></li>
    <li><a href="#-the-maths">The Maths</a></li>
    <li><a href="#-architecture">Architecture</a></li>
    <li><a href="#-built-with">Built With</a></li>
    <li><a href="#-project-structure">Project Structure</a></li>
    <li><a href="#-getting-started">Getting Started</a></li>
    <li><a href="#-verification">Verification</a></li>
    <li><a href="#-limitations">Limitations</a></li>
    <li><a href="#-license">License</a></li>
    <li><a href="#-contact">Contact</a></li>
  </ol>
</details>

---

## ✨ About the Project

**INTEREST.** is a frontend-only financial growth explorer. It is more than a calculator: change any value and watch maturity, interest, yield, charts and a period-by-period timeline respond instantly, then compare scenarios or convert the result into another currency.

It is built around three ideas:

- 🎯 **Precision** – one pure finance engine drives every number, chart, table and comparison.
- 🔍 **Clarity** – plain-language labels, honest notes and no jargon walls.
- 🎛 **Control** – simple or compound, any frequency, any duration, reinvested or paid out.

No framework, no build step, no account and no backend. Open it and play.

> [!NOTE]
> Results are **estimates**. Banks may use different day-count rules, rounding, tax treatment and payout adjustments.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🧩 Features

### 🧮 Calculator

| Capability | Details |
| :-- | :-- |
| **Principal** | Manual input, quick presets (10K, 50K, 100K, 1M), currency selector (INR, USD, EUR, GBP) |
| **Rate** | Numeric input plus slider, decimal rates (e.g. 7.25%), annual nominal |
| **Method** | Simple or compound interest |
| **Compounding** | Daily, weekly, monthly, quarterly, half-yearly, yearly or a custom number of periods per year |
| **Duration** | Years, months and days combined (e.g. 1y 3m 12d), calendar-aware |
| **Payout** | Cumulative (reinvested) or periodic payout (monthly, quarterly, half-yearly, yearly) |
| **Live results** | Maturity value, principal, total interest, effective annual yield, daily and monthly average interest |

### 📈 Growth Visualisation

- Three views: **Growth over time**, **Principal vs interest**, **Periodic earnings**
- Interactive tooltips, currency-formatted axes, responsive resizing
- Growth view zooms to the real range and puts accumulated interest on its own axis
- Reflects the chosen method and payout mode

### 🗓 Timeline — *"Your money, over time."*

- Daily, monthly, quarterly, half-yearly and yearly breakdowns
- Opening balance, interest earned, closing balance (plus **paid out** in payout mode)
- Paginated (12 rows per page) so long durations stay fast
- **CSV export** of the complete breakdown

### ⚖️ Compare Scenarios

- Up to three scenarios side by side, preloaded with an A / B / C example
- Add or duplicate your current setup, remove or clear scenarios
- Maturity, interest, effective yield, gap to the best option and a combined growth chart

### 💱 World Currencies

- Live exchange rates for roughly **160 currencies** with a converter (amount, from, to, animated swap)
- **Convert my maturity value** to turn your calculator result into any currency
- 30-day trend line for supported pairs
- A separate 3D card gallery: flag, name, country, symbol, decimals and live rate against your chosen base, with search
- Real data only: if offline, the last saved real rates are shown with their timestamp, otherwise an error — never invented numbers

### 🎬 Immersive Experience

- Sticky parallax hero with a self-drawing growth curve that zooms toward you
- A field of `₹ $ € £ %` glyphs flying through the screen as you scroll
- A portal transition from the hero into the calculator
- Eased (lerped) scroll motion and subtle cursor parallax
- Text that zooms into place, 3D panel reveals, animated counters, cursor-tilting converter
- Respects `prefers-reduced-motion`

### 🧰 Everything Else

- Reset, copy results, download a text report, share a calculation by URL
- Light and dark themes, remembered in `localStorage`
- Responsive layout, keyboard-accessible controls, labelled inputs
- Sensible empty and error states; never shows `NaN` or `Infinity`

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📐 The Maths

All calculations live in `js/finance-engine.js`, independent of the DOM.

**Simple interest**

```text
SI = P × r × t          Maturity = P + SI
```

**Compound interest** (nominal annual rate, compounded *n* times per year)

```text
A = P × (1 + r/n) ^ (n × t)
```

**Periodic payout** — interest is paid out each period and is **never** compounded. The report separates principal returned, total interest paid and total cash received.

**Effective annual yield**

```text
(Maturity / P) ^ (1 / t) − 1
```

| Convention | Choice |
| :-- | :-- |
| **Day basis** | Actual/365 (`t = days / 365`) |
| **Duration** | Calendar-aware; month-end dates are clamped, not assumed to be 30 days |
| **Daily compounding** | n = 365 |
| **Rounding** | None internally; rounded only for display |
| **Limits** | Negative principal blocked; principal capped at 1 trillion; invalid values handled safely |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🏗 Architecture

The finance engine is pure and framework-free. Everything else is a consumer of it.

```mermaid
flowchart LR
    A["index.html + CSS"] --> B["app.js · calculator.js"]
    B --> C["finance-engine.js"]
    C --> D["charts.js"]
    C --> E["timeline.js"]
    C --> F["comparison.js"]
    B --> G["currency.js"]
    G --> H[("Live FX APIs")]
```

| Module | Responsibility |
| :-- | :-- |
| `finance-engine.js` | Calculations, schedules and chart samples (no DOM) |
| `calculator.js` | Inputs, state, live results, share/copy/report |
| `charts.js` | Chart.js growth and comparison charts |
| `timeline.js` | Period table, pagination, CSV export |
| `comparison.js` | Scenario cards and comparison chart |
| `currency.js` | Live rates, converter, 3D currency gallery |
| `app.js` | Theme, hero parallax and scroll motion |
| `utilities.js` | Formatting, counters, downloads, toasts |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🛠 Built With

| Technology | Purpose |
| :-- | :-- |
| HTML5, CSS3 (variables, grid, 3D transforms) | Structure and styling |
| Vanilla JavaScript | All logic and animation |
| [Chart.js 4.4.1](https://www.chartjs.org/) | Charts (bundled locally in `assets/`) |
| [Google Fonts](https://fonts.google.com/) | Syne, Manrope, JetBrains Mono |
| [open.er-api.com](https://www.exchangerate-api.com/docs/free) | Live exchange rates |
| [Frankfurter](https://frankfurter.dev/) | 30-day ECB reference trend |
| [Flagcdn](https://flagcdn.com/) | Country flags |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📂 Project Structure

```text
interest-saas/
├── index.html
├── README.md
├── LICENSE
├── assets/
│   └── chart.umd.js
├── css/
│   ├── styles.css
│   ├── calculator.css
│   ├── currency.css
│   └── animations.css
└── js/
    ├── app.js
    ├── calculator.js
    ├── finance-engine.js
    ├── charts.js
    ├── timeline.js
    ├── comparison.js
    ├── currency.js
    └── utilities.js
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🚀 Getting Started

No build tools are required.

### Option 1 — VS Code Live Server

1. Open the `interest-saas` folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

### Option 2 — Any static server

```bash
cd interest-saas
python -m http.server 8000
```

Then open `http://localhost:8000`.

> [!TIP]
> Keep `index.html` beside the `css`, `js` and `assets` folders. An internet connection is needed for fonts, live rates, the 30-day trend and flags; the calculator itself works offline.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## ✅ Verification

The engine was checked against independently calculated values:

| Scenario | Expected maturity |
| :-- | :-- |
| ₹40,000 · 6% · daily compounding · 1 year | ₹42,473.25 |
| ₹20,000 · 7.25% · quarterly compounding · 1 year | ₹21,489.90 |
| ₹60,000 · 6% · simple · 1 year | ₹63,600.00 |
| Zero interest | Maturity equals principal |
| Monthly payout, 1 year | Interest paid out, never compounded |
| One-day duration, very large principal | Handled without `NaN` or `Infinity` |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🧭 Limitations

- Results are estimates and are not actual bank FD quotations.
- Exchange rates are refreshed about **once a day** by the data provider; this is not a tick-by-tick trading feed.
- The 30-day trend covers only currencies supported by the ECB reference data (roughly 30).
- Live rates, flags and fonts need an internet connection. Offline, the last saved rates are shown with their timestamp.
- Everything runs in the browser; nothing is stored on a server.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📬 Contact

**Soumallaya Mukherjee** · [@smukherjee-07](https://github.com/smukherjee-07)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<div align="center">
  <sub>Built for people who want to see what time does to money. 📈</sub>
</div>
