(() => {
  const original = window.INITIAL_DATA;
  const storageKey = "soejiwa-dashboard-v1";
  const themeKey = "soejiwa-theme";
  try {
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (error) {
    console.warn("Preferensi tema lokal tidak dapat dibaca.", error);
  }
  const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const monthShort = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const navGroups = [
    { title: "UTAMA", items: [{ id: "overview", label: "Ringkasan", icon: "◫" }] },
    { title: "OPERASIONAL", items: [
      { id: "Transaksi", label: "Transaksi", icon: "↗" },
      { id: "Stok", label: "Stok & opname", icon: "▤" },
      { id: "Mutasi", label: "Mutasi stok", icon: "⇄" },
      { id: "Gramasi", label: "Gramasi & resep", icon: "◉" },
      { id: "Menu", label: "Menu & harga", icon: "▧" }
    ] },
    { title: "TIM", items: [
      { id: "Karyawan", label: "Karyawan", icon: "♧" },
      { id: "Absensi", label: "Absensi", icon: "✓" },
      { id: "Gaji", label: "Gaji karyawan", icon: "Rp" }
    ] },
    { title: "LAINNYA", items: [
      { id: "Pengaturan", label: "Pengaturan", icon: "⚙" },
      { id: "Panduan", label: "Panduan", icon: "?" }
    ] }
  ];
  const definitions = {
    Transaksi: {
      title: "Transaksi", singular: "transaksi", description: "Catat pemasukan dan pengeluaran usaha dalam satu tempat.",
      fields: [
        f("Tanggal", "Tanggal", "date"), f("Jenis", "Jenis transaksi", "select", "transactionTypes"),
        f("Kategori", "Kategori", "select", "transactionCategories"), f("Keterangan", "Keterangan"),
        f("Metode", "Metode pembayaran", "select", "paymentMethods"), f("Jumlah (Rp)", "Jumlah (Rp)", "number")
      ],
      columns: ["Tanggal", "Jenis", "Kategori", "Keterangan", "Metode", "Jumlah (Rp)"]
    },
    Stok: {
      title: "Stok & opname", singular: "barang", description: "Pantau posisi stok, nilai persediaan, dan catat stok fisik saat opname.",
      fields: [
        f("Kode", "Kode barang"), f("Nama Barang", "Nama barang"), f("Satuan", "Satuan", "select", "units"),
        f("Harga Kemasan (Rp)", "Harga kemasan (Rp)", "number"), f("Isi Kemasan (dlm satuan)", "Isi kemasan", "number"),
        f("Stok Awal", "Stok awal", "number"), f("Stok Minimum", "Stok minimum", "number"), f("Stok Fisik (Opname)", "Stok fisik (opname)", "number")
      ],
      columns: ["Kode", "Nama Barang", "Satuan", "Harga / Satuan (Rp)", "Stok Sistem", "Stok Minimum", "Status", "Nilai Stok (Rp)"]
    },
    Mutasi: {
      title: "Mutasi stok", singular: "mutasi", description: "Catat pembelian, pemakaian, barang rusak, atau penyesuaian stok.",
      fields: [
        f("Tanggal", "Tanggal", "date"), f("Kode Barang", "Kode barang", "select", "stockCodes"),
        f("Jenis", "Jenis mutasi", "select", "mutationTypes"), f("Jumlah", "Jumlah", "number"), f("Keterangan", "Keterangan")
      ],
      columns: ["Tanggal", "Kode Barang", "Nama Barang", "Jenis", "Jumlah", "Keterangan"]
    },
    Gramasi: {
      title: "Gramasi & resep", singular: "bahan resep", description: "Tentukan takaran setiap bahan per porsi. Biaya dan ketersediaan porsi dihitung otomatis.",
      fields: [
        f("Menu", "Menu", "select", "menuNames"), f("Kode Bahan", "Kode bahan", "select", "stockCodes"),
        f("Takaran / Porsi", "Takaran per porsi", "number")
      ],
      columns: ["Menu", "Kode Bahan", "Nama Bahan", "Takaran / Porsi", "Satuan", "Biaya Bahan (Rp)", "Porsi Tersedia"]
    },
    Menu: {
      title: "Menu & harga", singular: "menu", description: "Atur target margin dan harga jual; HPP, rekomendasi harga, serta alarm dihitung otomatis.",
      fields: [
        f("Nama Menu", "Nama menu"), f("Kategori", "Kategori", "select", "menuCategories"),
        f("Target Margin", "Target margin (%)", "percent"), f("Harga Jual Aktual (Rp)", "Harga jual aktual (Rp)", "number")
      ],
      columns: ["Nama Menu", "Kategori", "HPP / Porsi (Rp)", "Target Margin", "Harga Rekomendasi (Rp)", "Harga Jual Aktual (Rp)", "Margin Aktual", "Porsi Tersedia", "Status Gabungan"]
    },
    Karyawan: {
      title: "Karyawan", singular: "karyawan", description: "Kelola data tim, gaji pokok bulanan, dan tunjangan harian.",
      fields: [
        f("ID", "ID karyawan"), f("Nama", "Nama lengkap"), f("Jabatan", "Jabatan"),
        f("Gaji Pokok / Bulan (Rp)", "Gaji pokok / bulan (Rp)", "number"), f("Tunjangan / Hari Hadir (Rp)", "Tunjangan / hari hadir (Rp)", "number")
      ],
      columns: ["ID", "Nama", "Jabatan", "Gaji Pokok / Bulan (Rp)", "Tunjangan / Hari Hadir (Rp)"]
    },
    Gaji: {
      title: "Gaji karyawan", singular: "rekap gaji", description: "Rekap gaji bersih otomatis berdasarkan absensi dan aturan penggajian.",
      fields: [],
      columns: ["ID", "Nama", "Jabatan", "Gaji Pokok", "Hari Kerja", "Izin", "Sakit", "Alpa", "Hadir", "Tunjangan", "Pot. Izin", "Pot. Sakit", "Pot. Alpa", "GAJI BERSIH"]
    },
    Absensi: {
      title: "Absensi", singular: "absensi", description: "Cukup catat karyawan yang izin, sakit, atau alpa. Hari lainnya dihitung hadir.",
      fields: [
        f("Tanggal", "Tanggal", "date"), f("ID Karyawan", "Karyawan", "select", "employeeIds"),
        f("Status", "Status absensi", "select", "attendanceStatuses"), f("Keterangan", "Keterangan")
      ],
      columns: ["Tanggal", "ID Karyawan", "Nama", "Status", "Keterangan"]
    }
  };
  function f(key, label, type, options) { return { key, label, type: type || "text", options }; }
  let state = loadState();
  let page = "overview";
  let search = "";
  const nowDate = new Date();
  let selectedYear = nowDate.getFullYear();
  let selectedMonth = nowDate.getMonth() + 1;
  let visibleRows = 10;

  function loadState() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return repairLists(JSON.parse(saved));
    } catch (error) {
      console.warn("Data lokal tidak dapat dibaca.", error);
    }
    return JSON.parse(JSON.stringify(original));
  }
  function repairLists(data) {
    // Perbaiki daftar pilihan yang sempat tersimpan menyatu dengan tanda \n literal.
    const lists = data && data.settings && data.settings.lists;
    if (!lists) return data;
    Object.keys(lists).forEach(key => {
      if (!Array.isArray(lists[key])) return;
      lists[key] = lists[key].flatMap(value => {
        if (typeof value !== "string" || !value.includes("\\n")) return [value];
        return value.split("\\n").map(v => v.trim()).filter(Boolean).map(v => key === "years" ? Number(v) : v);
      });
    });
    return data;
  }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function dateToISO(date) {
    // Tambah 12 jam agar selisih detik/zona waktu dari Excel tidak menggeser tanggal.
    const d = new Date(date.getTime() + 12 * 3600 * 1000);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      toast("Penyimpanan lokal gagal. Ruang penyimpanan mungkin penuh.", true);
      console.error(error);
    }
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
  function num(value) { const result = Number(value); return Number.isFinite(result) ? result : 0; }
  function idr(value, compact) {
    const n = num(value);
    if (compact && Math.abs(n) >= 1e9) return "Rp " + (n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " M";
    if (compact && Math.abs(n) >= 1e6) return "Rp " + (n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }
  function quantity(value) { return num(value).toLocaleString("id-ID", { maximumFractionDigits: 2 }); }
  function ratio(value) { return `${Math.round(num(value) * 100)}%`; }
  function fmtDate(date) {
    if (!date) return "—";
    const d = new Date(`${date}T00:00:00`);
    return Number.isNaN(d.getTime()) ? esc(date) : d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  }
  function monthDate(date) { return String(date || "").slice(0, 7); }
  function getSheet(name) { return state.sheets[name] || []; }
  function inPeriod(row, field, year, month) {
    const value = row[field] || "";
    return String(value).slice(0, 4) === String(year) && (month == null || Number(String(value).slice(5, 7)) === month);
  }
  function stockRows() {
    const mutations = getSheet("Mutasi");
    const recipeRows = getSheet("Gramasi");
    return getSheet("Stok").map((item, sourceIndex) => {
      const code = item["Kode"];
      const changes = mutations.filter(m => m["Kode Barang"] === code);
      const incoming = changes.filter(m => m["Jenis"] === "Masuk").reduce((sum, m) => sum + num(m["Jumlah"]), 0);
      const outgoing = changes.filter(m => m["Jenis"] === "Keluar").reduce((sum, m) => sum + num(m["Jumlah"]), 0);
      const qty = num(item["Stok Awal"]) + incoming - outgoing;
      const perUnit = num(item["Isi Kemasan (dlm satuan)"]) ? num(item["Harga Kemasan (Rp)"]) / num(item["Isi Kemasan (dlm satuan)"]) : 0;
      const recipes = recipeRows.filter(r => r["Kode Bahan"] === code);
      const status = qty <= 0 ? "HABIS" : qty <= num(item["Stok Minimum"]) ? "MENIPIS" : "AMAN";
      return { ...item, __sourceIndex: sourceIndex, "Total Masuk": incoming, "Total Keluar": outgoing, "Harga / Satuan (Rp)": perUnit, "Stok Sistem": qty, "Status": status, "Nilai Stok (Rp)": qty * perUnit, "No. Alarm": status === "AMAN" ? "" : "!" };
    });
  }
  function menuRows() {
    const stocks = stockRows();
    const recipeRows = getSheet("Gramasi");
    return getSheet("Menu").map((menu, sourceIndex) => {
      const recipes = recipeRows.filter(r => r["Menu"] === menu["Nama Menu"]);
      let hpp = 0;
      let servings = recipes.length ? Infinity : 0;
      recipes.forEach(recipe => {
        const stock = stocks.find(s => s["Kode"] === recipe["Kode Bahan"]);
        const amount = num(recipe["Takaran / Porsi"]);
        const price = stock ? num(stock["Harga / Satuan (Rp)"]) : 0;
        const available = stock && amount > 0 ? Math.floor(num(stock["Stok Sistem"]) / amount) : 0;
        hpp += amount * price;
        servings = Math.min(servings, available);
      });
      const target = num(menu["Target Margin"]);
      const step = Math.max(1, num(state.settings.rounding) || 500);
      const recommended = target < 1 ? Math.ceil((hpp / (1 - target)) / step) * step : 0;
      const sale = num(menu["Harga Jual Aktual (Rp)"]);
      const margin = sale > 0 ? (sale - hpp) / sale : 0;
      const priceAlarm = !recipes.length ? "BELUM ADA RESEP" : !sale ? "ISI HARGA JUAL" : margin < target ? "MARGIN KURANG" : "OK";
      const stockAlarm = servings <= 0 ? "HABIS" : servings < num(state.settings.criticalPortions) ? "STOK KRITIS" : "AMAN";
      const overall = priceAlarm !== "OK" ? priceAlarm : stockAlarm !== "AMAN" ? `STOK ${stockAlarm}` : "OK";
      return { ...menu, __sourceIndex: sourceIndex, "HPP / Porsi (Rp)": hpp, "Harga Rekomendasi (Rp)": recommended, "Laba / Porsi (Rp)": sale - hpp, "Margin Aktual": margin, "Porsi Tersedia (dari stok)": servings === Infinity ? 0 : servings, "Alarm Harga": priceAlarm, "Alarm Stok": stockAlarm, "Status Gabungan": overall };
    });
  }
  function payrollRows(year, month) {
    const workDays = Math.max(1, num(state.settings.workingDays) || 26);
    const absences = getSheet("Absensi").filter(row => inPeriod(row, "Tanggal", year, month));
    const pct = { "Izin": num(state.settings.leavePercent), "Sakit": num(state.settings.sickPercent), "Alpa": num(state.settings.absentPercent) };
    return getSheet("Karyawan").map(employee => {
      const records = absences.filter(a => a["ID Karyawan"] === employee["ID"]);
      const count = status => records.filter(a => a["Status"] === status).length;
      const leave = count("Izin"), sick = count("Sakit"), absent = count("Alpa");
      const present = Math.max(0, workDays - leave - sick - absent);
      const daily = num(employee["Gaji Pokok / Bulan (Rp)"]) / workDays;
      const allowance = present * num(employee["Tunjangan / Hari Hadir (Rp)"]);
      const deductions = daily * (leave * pct["Izin"] + sick * pct["Sakit"] + absent * pct["Alpa"]);
      const net = num(employee["Gaji Pokok / Bulan (Rp)"]) + allowance - deductions;
      return { "ID": employee["ID"], "Nama": employee["Nama"], "Jabatan": employee["Jabatan"], "Gaji Pokok": num(employee["Gaji Pokok / Bulan (Rp)"]), "Hari Kerja": workDays, "Izin": leave, "Sakit": sick, "Alpa": absent, "Hadir": present, "Tunjangan": allowance, "Gaji / Hari": daily, "Pot. Izin": daily * leave * pct["Izin"], "Pot. Sakit": daily * sick * pct["Sakit"], "Pot. Alpa": daily * absent * pct["Alpa"], "GAJI BERSIH": net };
    });
  }
  function periodTotals(year, month) {
    const txns = getSheet("Transaksi").filter(row => inPeriod(row, "Tanggal", year, month));
    const income = txns.filter(r => r["Jenis"] === "Pemasukan").reduce((sum, r) => sum + num(r["Jumlah (Rp)"]), 0);
    const expense = txns.filter(r => r["Jenis"] === "Pengeluaran").reduce((sum, r) => sum + num(r["Jumlah (Rp)"]), 0);
    const payroll = payrollRows(year, month).reduce((sum, r) => sum + num(r["GAJI BERSIH"]), 0);
    return { income, expense, gross: income - expense, payroll, net: income - expense - payroll, transactions: txns };
  }
  function toast(message, error) {
    const node = document.createElement("div");
    node.className = `toast${error ? " error" : ""}`;
    node.textContent = message;
    document.getElementById("toast-region").appendChild(node);
    setTimeout(() => node.remove(), 3300);
  }
  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }
  function addThemeButton() {
    const actions = document.querySelector(".top-actions");
    if (!actions || document.getElementById("themeBtn")) return;

    const button = document.createElement("button");
    button.id = "themeBtn";
    button.type = "button";
    button.className = "button button-quiet";
    button.addEventListener("click", () => {
      const nextTheme = isDarkTheme() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem(themeKey, nextTheme);
      } catch (error) {
        console.warn("Preferensi tema lokal tidak dapat disimpan.", error);
      }
      paintThemeButton(button);
    });
    paintThemeButton(button);
    actions.prepend(button);
  }
  function paintThemeButton(button) {
    button.innerHTML = isDarkTheme()
      ? '<span class="button-symbol">☀️</span><span>Terang</span>'
      : '<span class="button-symbol">🌙</span><span>Gelap</span>';
    button.setAttribute("aria-pressed", String(isDarkTheme()));
  }
  function renderNav() {
    const nav = document.getElementById("main-nav");
    nav.innerHTML = navGroups.map((group, index) => `${index ? '<div class="nav-divider"></div>' : ""}<div class="sidebar-label">${group.title}</div>${group.items.map(item => `<button class="nav-link${page === item.id ? " active" : ""}" data-page="${item.id}"><span class="nav-icon">${item.icon}</span><span>${item.label}</span>${item.id === "Stok" && stockRows().filter(s => s.Status !== "AMAN").length ? `<span class="nav-count">${stockRows().filter(s => s.Status !== "AMAN").length}</span>` : ""}</button>`).join("")}`).join("");
  }
  function setPage(next) {
    page = next;
    search = "";
    visibleRows = 10;
    document.getElementById("sidebar").classList.remove("open");
    render();
  }
  function header(title, subtitle, right) {
    return `<div class="page-heading"><div><div class="eyebrow">${esc(state.settings.businessName || "Kedai Soejiwa")} · DASHBOARD</div><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${right || ""}</div>`;
  }
  function filters() {
    const years = [...new Set([...getSheet("Transaksi").map(t => Number(String(t["Tanggal"]).slice(0, 4))), ...((state.settings.lists.years || []).map(Number))].filter(Boolean))].sort((a,b) => a-b);
    if (!years.includes(Number(selectedYear))) years.push(Number(selectedYear));
    return `<div class="filters"><select class="filter-select" id="year-filter" aria-label="Pilih tahun">${years.sort((a,b)=>a-b).map(y=>`<option value="${y}"${Number(selectedYear)===y?" selected":""}>${y}</option>`).join("")}</select><select class="filter-select" id="month-filter" aria-label="Pilih bulan">${monthNames.map((m,i)=>`<option value="${i+1}"${selectedMonth===i+1?" selected":""}>${m}</option>`).join("")}</select></div>`;
  }
  function groupedBars(rows, series, label, currency, ariaLabel) {
    const w=700,h=195,left=44,right=9,top=10,bottom=30,plotW=w-left-right,plotH=h-top-bottom;
    const max=Math.max(1,...rows.flatMap(row=>series.map(s=>num(row[s.key]))))*1.12;
    const groupWidth=plotW/Math.max(rows.length,1),barGap=2,barWidth=Math.min(13,(groupWidth*.66-(series.length-1)*barGap)/series.length);
    const ticks=currency?[0,.5,1].map(r=>({value:max*r,position:r})):Array.from(new Set([0,Math.ceil(max/2),Math.ceil(max)])).map(value=>({value,position:value/max}));
    const yLabels=ticks.map(tick=>`<line class="grid-line" x1="${left}" y1="${top+plotH*(1-tick.position)}" x2="${w-right}" y2="${top+plotH*(1-tick.position)}"/><text class="chart-label" x="0" y="${top+plotH*(1-tick.position)+3}">${currency?Math.round(tick.value/1e6).toLocaleString("id-ID")+"jt":Math.round(tick.value)}</text>`).join("");
    const bars=rows.map((row,i)=>{
      const start=left+i*groupWidth+(groupWidth-(series.length*barWidth+(series.length-1)*barGap))/2;
      const columns=series.map((item,j)=>{
        const value=num(row[item.key]),height=value/max*plotH,x=start+j*(barWidth+barGap),y=top+plotH-height;
        const title=`${row[label]} · ${item.name}: ${currency?idr(value):quantity(value)}`;
        return `<rect class="compare-bar ${item.className}" x="${x}" y="${y}" width="${barWidth}" height="${Math.max(1,height)}"><title>${esc(title)}</title></rect>`;
      }).join("");
      const name=String(row[label]||"").slice(0,currency?14:10);
      return `${columns}<text class="chart-label" text-anchor="middle" x="${left+(i+.5)*groupWidth}" y="${h-5}">${esc(name)}</text>`;
    }).join("");
    const aria=ariaLabel||(currency?"Perbandingan HPP dan harga jual menu":"Rekap absensi karyawan");
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${yLabels}${bars}</svg>`;
  }
  function pieChart(entries, total) {
    const colors=["#9271ec","#2564b1","#f0b658","#ff0e26","#27fdaf","#f34e8d","#57cdff"];
    let angle=-Math.PI/2;
    const arcs=entries.map((item,i)=>{
      const part=total?item.value/total:0;
      if(!part) return "";
      if(part>=1) return `<circle cx="60" cy="60" r="50" fill="${colors[i%colors.length]}"/>`;
      const end=angle+part*Math.PI*2;
      const startX=60+50*Math.cos(angle),startY=60+50*Math.sin(angle);
      const endX=60+50*Math.cos(end),endY=60+50*Math.sin(end);
      const slice=`<path d="M60 60 L${startX} ${startY} A50 50 0 ${part>.5?1:0} 1 ${endX} ${endY} Z" fill="${colors[i%colors.length]}"/>`;
      angle=end; return slice;
    }).join("");
    return `<svg class="pie-chart" viewBox="0 0 120 120" role="img" aria-label="Komposisi pengeluaran per kategori">${arcs}</svg>`;
  }
  function monthlyStats(year) {
    return monthNames.map((_,i)=>{
      const txns=getSheet("Transaksi").filter(r=>inPeriod(r,"Tanggal",year,i+1));
      const income=txns.filter(r=>r.Jenis==="Pemasukan").reduce((s,r)=>s+num(r["Jumlah (Rp)"]),0);
      const expense=txns.filter(r=>r.Jenis==="Pengeluaran").reduce((s,r)=>s+num(r["Jumlah (Rp)"]),0);
      return { income, expense };
    });
  }
  function dailyValues(totals, year, month) {
    const days=new Date(year,month,0).getDate();
    return Array.from({length:days},(_,i)=>totals.transactions.filter(r=>Number(String(r.Tanggal).slice(8,10))===i+1&&r.Jenis==="Pemasukan").reduce((s,r)=>s+num(r["Jumlah (Rp)"]),0));
  }
  function dailyBars(values) {
    const w=700,h=162,left=20,right=7,top=5,bottom=20,plotW=w-left-right,plotH=h-top-bottom,max=Math.max(1,...values);
    const step=plotW/values.length,barW=Math.max(2,step*.57);
    const bars=values.map((v,i)=>`<rect class="bar" x="${left+i*step+(step-barW)/2}" y="${top+plotH-v/max*plotH}" width="${barW}" height="${Math.max(1,v/max*plotH)}"><title>${i+1} ${monthNames[selectedMonth-1]}: ${idr(v)}</title></rect>`).join("");
    const ticks=[1,Math.ceil(values.length/4),Math.ceil(values.length/2),Math.ceil(values.length*3/4),values.length].filter((v,i,a)=>a.indexOf(v)===i);
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik pemasukan harian">${bars}${ticks.map(d=>`<text class="chart-label" text-anchor="middle" x="${left+(d-.5)*step}" y="${h-2}">${d}</text>`).join("")}</svg>`;
  }
  function alarmTable(title, description, headers, rows, getCells, emptyText, pageLink) {
    const body=rows.length?rows.map((row,index)=>`<tr><td>${index+1}</td>${getCells(row).map(cell=>`<td>${cell}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${headers.length}"><div class="empty-state">${emptyText}</div></td></tr>`;
    return `<article class="card alarm-table-card"><div class="card-header"><div><h2>${title}</h2><p class="card-description">${description}</p></div><button class="text-link" data-page="${pageLink}">Lihat semua ↗</button></div><div class="table-scroll"><table class="data-table alarm-data-table"><thead><tr>${headers.map(item=>`<th>${item}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div></article>`;
  }
  function renderOverview() {
    const totals=periodTotals(selectedYear,selectedMonth),stock=stockRows(),menus=menuRows();
    const stockAlarms=stock.filter(s=>s.Status!=="AMAN");
    const menuAlarms=menus.filter(m=>m["Status Gabungan"]!=="OK");
    const monthly=monthlyStats(selectedYear);
    const expenses=totals.transactions.filter(t=>t.Jenis==="Pengeluaran").reduce((map,t)=>{map[t.Kategori]=(map[t.Kategori]||0)+num(t["Jumlah (Rp)"]);return map;},{});
    const expenseEntries=Object.entries(expenses).map(([name,value])=>({name,value})).sort((a,b)=>b.value-a.value);
    const topExpenses=expenseEntries.slice(0,4);
    const totalExpense=expenseEntries.reduce((s,e)=>s+e.value,0);
    const attendance=payrollRows(selectedYear,selectedMonth);
    const monthName=monthNames[selectedMonth-1];
    const percentExpense=totals.income?Math.round(totals.expense/totals.income*100):0;
    const percentNet=totals.income?Math.round(totals.net/totals.income*100):0;
    const expenseCategories=(state.settings.lists.expenseCategories||[]).map(name=>({name,value:expenses[name]||0})).sort((a,b)=>b.value-a.value);
    const financeSeries=[
      {key:"income",name:"Pemasukan",className:"bar-sale"},
      {key:"expense",name:"Pengeluaran",className:"bar-sick"}
    ];
    const chartRight=`<div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i>Pemasukan</span><span class="legend-item"><i class="legend-dot orange"></i>Pengeluaran</span></div>`;
    const stockAlarmTable=alarmTable("Alarm stok barang",`${stockAlarms.length} dari ${stock.length} item perlu diperiksa.`,["No","Nama Barang","Stok","Minimum","Satuan","Status"],stockAlarms,row=>[
      esc(row["Nama Barang"]),quantity(row["Stok Sistem"]),quantity(row["Stok Minimum"]),esc(row.Satuan),`<span class="badge${row.Status==="HABIS"?"":" amber"}">${esc(row.Status)}</span>`
    ],"Tidak ada alarm stok.", "Stok");
    const menuAlarmTable=alarmTable("Alarm gramasi & harga menu",`${menuAlarms.length} menu memerlukan tindak lanjut.`,["No","Menu","HPP (Rp)","Margin","Porsi","Alarm"],menuAlarms,row=>[
      esc(row["Nama Menu"]),idr(row["HPP / Porsi (Rp)"]),ratio(row["Margin Aktual"]),quantity(row["Porsi Tersedia (dari stok)"]),`<span class="badge amber">${esc(row["Status Gabungan"])}</span>`
    ],"Tidak ada alarm menu.", "Menu");
    const attendanceSeries=[
      {key:"Izin",name:"Izin",className:"bar-leave"},
      {key:"Sakit",name:"Sakit",className:"bar-sick"},
      {key:"Alpa",name:"Alpa",className:"bar-absent"}
    ];
    const attendanceLegend=`<div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i>Izin</span><span class="legend-item"><i class="legend-dot orange"></i>Sakit</span><span class="legend-item"><i class="legend-dot red"></i>Alpa</span></div>`;
    return `${header("Dahboard Soejiwa", "Pantau performa usaha dan kondisi operasional dalam satu tampilan.", filters())}
      <div class="filter-note"><span>◷</span><span>Menampilkan performa <strong>${monthName} ${selectedYear}</strong> · Data diperbarui otomatis dari catatan operasional.</span></div>
      <div class="metric-grid">
        ${metric("Total pemasukan", idr(totals.income,true), `Dari ${totals.transactions.filter(t=>t.Jenis==="Pemasukan").length} transaksi`, "↗", "")}
        ${metric("Total pengeluaran", idr(totals.expense,true), `${percentExpense}% dari pemasukan`, "↘", "orange")}
        ${metric("Laba kotor", idr(totals.gross,true), `${totals.income?Math.round(totals.gross/totals.income*100):0}% margin kotor`, "◒", "blue")}
        ${metric("Gaji karyawan", idr(totals.payroll,true), `Untuk ${attendance.length} karyawan`, "♧", "orange")}
        ${metric("Laba bersih", idr(totals.net,true), `${percentNet}% margin bersih`, "⌁", "green")}
        ${metric("Alarm stok", String(stockAlarms.length), `Dari ${stock.length} item · ${menuAlarms.length} menu beralarm`, "!", "red")}
      </div>
      <div class="overview-grid">
        <article class="card">
          <div class="card-header"><div><h2>Arus keuangan</h2><p class="card-description">Perbandingan pemasukan dan pengeluaran · ${selectedYear}</p></div>${chartRight}</div>
          <div class="chart-wrap">${groupedBars(monthly.map((month,index)=>({...month,label:monthShort[index]})),financeSeries,"label",true,"Pemasukan dan pengeluaran per bulan")}</div>
        </article>
        <article class="card breakdown-card">
          <div class="card-header"><div><h2>Pengeluaran per kategori</h2><p class="card-description">${monthName} · total ${idr(totalExpense,true)}</p></div><button class="text-link" data-page="Transaksi">Lihat transaksi</button></div>
          <div class="breakdown-body">
            <div class="donut-row">${pieChart(expenseCategories,totalExpense)}<div class="donut-legend">${topExpenses.length?topExpenses.map((item,i)=>`<div class="donut-item"><span class="donut-name"><i class="legend-dot" style="background:${["#477d55","#8eaa78","#e5a56d","#879cab"][i%4]}"></i><span>${esc(item.name)}</span></span><strong>${totalExpense?Math.round(item.value/totalExpense*100):0}%</strong></div>`).join(""):'<span class="page-subtitle">Belum ada pengeluaran bulan ini</span>'}</div></div>
            <div class="expense-list">${topExpenses.length?topExpenses.slice(0,4).map(item=>`<div class="expense-row"><span>${esc(item.name)}</span><strong>${idr(item.value,true)}</strong><div class="progress"><i style="width:${Math.max(3,Math.round(item.value/(topExpenses[0]?.value||1)*100))}%"></i></div></div>`).join(""):'<span class="page-subtitle">Catat transaksi untuk melihat rincian.</span>'}</div>
          </div>
        </article>
      </div>
      <div class="lower-grid">
        <article class="card">
          <div class="card-header"><div><h2>Pemasukan harian</h2><p class="card-description">Tren penjualan selama ${monthName}</p></div><span class="badge green">Total ${idr(totals.income,true)}</span></div>
          <div class="daily-chart">${dailyBars(dailyValues(totals,selectedYear,selectedMonth))}</div>
        </article>
        <article class="card alarm-card">
          <div class="card-header"><div><h2>Ringkasan alarm</h2><p class="card-description">Bahan dan menu yang perlu ditindaklanjuti</p></div><span class="badge${stockAlarms.length+menuAlarms.length?" amber":" green"}">${stockAlarms.length+menuAlarms.length} alarm</span></div>
          <div class="alarm-counts"><button class="alarm-count-row" data-page="Stok"><span class="alarm-count-icon">▤</span><span><strong>Stok barang</strong><small>${stockAlarms.length} dari ${stock.length} item perlu dicek</small></span><b>${stockAlarms.length}</b><span class="alarm-chevron">›</span></button><button class="alarm-count-row" data-page="Menu"><span class="alarm-count-icon menu">◉</span><span><strong>Gramasi & harga menu</strong><small>${menuAlarms.length} dari ${menus.length} menu beralarm</small></span><b>${menuAlarms.length}</b><span class="alarm-chevron">›</span></button></div>
          <div class="stock-summary"><span>Ambang alarm porsi: ${quantity(state.settings.criticalPortions)} porsi</span><button class="text-link" data-page="Pengaturan">Pengaturan ↗</button></div>
        </article>
      </div>
      <div class="analytics-grid">
        <article class="card">
          <div class="card-header"><div><h2>Rekap absensi</h2><p class="card-description">Jumlah izin, sakit, dan alpa · ${monthName} ${selectedYear}</p></div>${attendanceLegend}</div>
          <div class="comparison-chart">${groupedBars(attendance.slice(0,10),attendanceSeries,"Nama",false)}</div>
        </article>
      </div>
      <div class="alarm-table-grid">${stockAlarmTable}${menuAlarmTable}</div>`;
  }
  function metric(label,value,foot,icon,color) {
    return `<article class="card metric-card"><div class="metric-top"><span class="metric-label">${label}</span><span class="metric-icon ${color==="green"?"":color}">${icon}</span></div><div class="metric-value">${esc(value)}</div><div class="metric-foot"><span class="${color==="orange"?"warning":color==="red"?"warning":"positive"}">●</span>${esc(foot)}</div></article>`;
  }
  function optionValues(key) {
    const lists=state.settings.lists||{};
    const options={
      transactionTypes:lists.transactionTypes||["Pemasukan","Pengeluaran"],
      transactionCategories:[...(lists.incomeCategories||[]),...(lists.expenseCategories||[])],
      paymentMethods:lists.paymentMethods||[], units:lists.units||[],
      mutationTypes:lists.mutationTypes||["Masuk","Keluar"],
      menuCategories:lists.menuCategories||["Minuman","Makanan"],
      menuNames:getSheet("Menu").map(m=>m["Nama Menu"]).filter(Boolean),
      stockCodes:getSheet("Stok").map(s=>s.Kode).filter(Boolean),
      employeeIds:getSheet("Karyawan").map(e=>e.ID).filter(Boolean),
      attendanceStatuses:lists.attendanceStatuses||["Izin","Sakit","Alpa"]
    };
    return options[key]||[];
  }
  function computeRow(sheet,row) {
    if(sheet==="Stok") return stockRows().find(s=>s.Kode===row.Kode)||row;
    if(sheet==="Menu") return menuRows().find(m=>m["Nama Menu"]===row["Nama Menu"])||row;
    if(sheet==="Gramasi") {
      const stock=stockRows().find(s=>s.Kode===row["Kode Bahan"]);
      const qty=num(row["Takaran / Porsi"]), perUnit=stock?num(stock["Harga / Satuan (Rp)"]):0;
      return {...row,"Nama Bahan":stock?.["Nama Barang"]||"","Satuan":stock?.Satuan||"","Harga / Satuan (Rp)":perUnit,"Biaya Bahan (Rp)":qty*perUnit,"Stok Sistem Saat Ini":stock?.["Stok Sistem"]||0,"Porsi Tersedia":qty?Math.floor(num(stock?.["Stok Sistem"])/qty):0};
    }
    if(sheet==="Mutasi") return {...row,"Nama Barang":stockRows().find(s=>s.Kode===row["Kode Barang"])?.["Nama Barang"]||""};
    if(sheet==="Absensi") return {...row,"Nama":getSheet("Karyawan").find(e=>e.ID===row["ID Karyawan"])?.Nama||""};
    return row;
  }
  function displayValue(sheet,key,value,row) {
    if(key==="Jumlah (Rp)"||key==="Harga Kemasan (Rp)"||key==="Harga / Satuan (Rp)"||key==="Nilai Stok (Rp)"||key==="HPP / Porsi (Rp)"||key==="Harga Rekomendasi (Rp)"||key==="Harga Jual Aktual (Rp)"||key==="Laba / Porsi (Rp)"||key==="Gaji Pokok / Bulan (Rp)"||key==="GAJI BERSIH"||key==="Tunjangan / Hari Hadir (Rp)"||key==="Tunjangan"||key.startsWith("Pot.")||key==="Gaji Pokok"||key==="Gaji / Hari"||key==="Total") return idr(value);
    if(key==="Target Margin"||key==="Margin Aktual") return ratio(value);
    if(key==="Tanggal") return fmtDate(value);
    if(key==="Status"||key==="Status Gabungan"||key==="Alarm Harga"||key==="Alarm Stok") {
      const tone=value==="AMAN"||value==="OK"?"green":value==="MENIPIS"||String(value).includes("KRITIS")||String(value).includes("MARGIN")||value==="ISI HARGA JUAL"||value==="BELUM ADA RESEP"?"amber":"";
      return `<span class="badge ${tone}">${esc(value||"—")}</span>`;
    }
    if(["Stok Sistem","Stok Minimum","Stok Fisik (Opname)","Selisih","Total Masuk","Total Keluar","Jumlah","Hadir","Izin","Sakit","Alpa","Porsi Tersedia","Porsi Tersedia (dari stok)","Takaran / Porsi"].includes(key)) return quantity(value);
    return esc(value==null||value===""?"—":value);
  }
  function rowsForPage(sheet) {
    if(sheet==="Stok") return stockRows();
    if(sheet==="Menu") return menuRows();
    if(sheet==="Gramasi"||sheet==="Mutasi"||sheet==="Absensi") return getSheet(sheet).map((r,i)=>({...computeRow(sheet,r),__sourceIndex:i})).filter(r=>sheet==="Gramasi"||inPeriod(r,"Tanggal",selectedYear,selectedMonth));
    if(sheet==="Gaji") return payrollRows(selectedYear,selectedMonth);
    if(sheet==="Transaksi") return getSheet(sheet).map((r,i)=>({...r,__sourceIndex:i})).filter(r=>inPeriod(r,"Tanggal",selectedYear,selectedMonth));
    if(sheet==="Karyawan") return getSheet(sheet).map((r,i)=>({...r,__sourceIndex:i}));
    return getSheet(sheet);
  }
  function renderDataPage(sheet) {
    const def=definitions[sheet];
    const rows=rowsForPage(sheet);
    const filtered=rows.filter(row=>Object.values(row).some(value=>String(value??"").toLowerCase().includes(search.toLowerCase())));
    const shown=filtered.slice(0,visibleRows);
    const columns=def.columns;
    const actions=sheet==="Gaji"?"":'<th>Aksi</th>';
    const tableRows=shown.map(row=>{
      const sourceIndex=row.__sourceIndex??rows.indexOf(row);
      const isIn=row["Jenis"]==="Pemasukan";
      const cells=columns.map(key=>{
        if(sheet==="Transaksi"&&key==="Jenis") return `<td><span class="tag ${isIn?"tag-in":"tag-out"}">${esc(row[key])}</span></td>`;
        if(sheet==="Transaksi"&&key==="Jumlah (Rp)") return `<td class="amt ${isIn?"amt-in":"amt-out"}">${isIn?"+":"−"} ${idr(row[key])}</td>`;
        return `<td>${displayValue(sheet,key,columnValue(sheet,row,key),row)}</td>`;
      }).join("");
      const editLabel=sheet==="Transaksi"?"✎ Ubah":"✎";
      const deleteLabel=sheet==="Transaksi"?"✕ Hapus":"×";
      const rowActions=sheet==="Gaji"?"":`<td><div class="row-actions"><button class="icon-action" data-action="edit" data-sheet="${sheet}" data-index="${sourceIndex}" title="Ubah">${editLabel}</button><button class="icon-action danger" data-action="delete" data-sheet="${sheet}" data-index="${sourceIndex}" title="Hapus">${deleteLabel}</button></div></td>`;
      return `<tr>${cells}${rowActions}</tr>`;
    }).join("");
    const topActions=sheet==="Gaji"?`<span class="badge green">${monthNames[selectedMonth-1]} ${selectedYear}</span>`:`${sheet==="Mutasi"?'<button class="button button-quiet" data-action="sale" data-sheet="Mutasi">Catat penjualan</button> ':""}<button class="button button-dark" data-action="add" data-sheet="${sheet}"><span class="button-symbol">＋</span>Tambah ${def.singular}</button>`;
    const total=sheet==="Stok"?`<div class="summary-strip">${summary("Total item",rows.length)}${summary("Item perlu restok",rows.filter(r=>r.Status!=="AMAN").length)}${summary("Nilai persediaan",idr(rows.reduce((s,r)=>s+num(r["Nilai Stok (Rp)"]),0),true))}</div>`:
      sheet==="Menu"?`<div class="summary-strip">${summary("Total menu",rows.length)}${summary("Menu beralarm",rows.filter(r=>r["Status Gabungan"]!=="OK").length)}${summary("Kategori",new Set(rows.map(r=>r.Kategori)).size)}</div>`:
      sheet==="Gaji"?`<div class="summary-strip">${summary("Total gaji bersih",idr(rows.reduce((s,r)=>s+num(r["GAJI BERSIH"]),0),true))}${summary("Karyawan",rows.length)}${summary("Hari kerja",state.settings.workingDays)}</div>`:
      sheet==="Transaksi"?`<div class="summary-strip">${summary("Pemasukan periode",idr(periodTotals(selectedYear,selectedMonth).income,true))}${summary("Pengeluaran periode",idr(periodTotals(selectedYear,selectedMonth).expense,true))}${summary("Jumlah transaksi",rows.filter(r=>inPeriod(r,"Tanggal",selectedYear,selectedMonth)).length)}</div>`:"";
    const periodFilter=["Transaksi","Mutasi","Absensi","Gaji"].includes(sheet)?filters():"";
    return `${header(def.title,def.description,periodFilter)}${total}<div class="toolbar"><div class="toolbar-left"><input class="search-input" id="table-search" value="${esc(search)}" placeholder="⌕  Cari ${def.singular}..." aria-label="Cari"></div><div class="toolbar-right">${topActions}</div></div>
      <article class="card table-card"><div class="table-scroll"><table class="data-table"><thead><tr>${columns.map(c=>`<th>${esc(c)}</th>`).join("")}${actions}</tr></thead><tbody>${tableRows||`<tr><td colspan="${columns.length+(sheet==="Gaji"?0:1)}"><div class="empty-state"><div class="empty-icon">⌕</div>${search?"Tidak ada hasil yang cocok.":"Belum ada data. Tambahkan catatan pertama untuk memulai."}</div></td></tr>`}</tbody></table></div><div class="table-foot"><span>Menampilkan ${shown.length} dari ${filtered.length} data</span>${filtered.length>visibleRows?'<button class="text-link" id="show-more">Muat lainnya</button>':`<span>${search?"Hasil pencarian":"Data tersimpan di perangkat ini"}</span>`}</div></article>`;
  }
  function summary(label,value) { return `<div class="card summary-chip"><span>${label}</span><strong>${esc(value)}</strong></div>`; }
  function columnValue(sheet,row,key) {
    if(sheet==="Menu"&&key==="Porsi Tersedia") return row["Porsi Tersedia (dari stok)"];
    return row[key];
  }
  function renderSettings() {
    const s=state.settings, lists=s.lists;
    const keys=[
      ["businessName","Nama usaha","text"],["workingDays","Hari kerja per bulan","number"],
      ["leavePercent","Potongan izin (% gaji harian)","number"],["sickPercent","Potongan sakit (% gaji harian)","number"],
      ["absentPercent","Potongan alpa (% gaji harian)","number"],["criticalPortions","Alarm porsi kritis (jika porsi tersedia <)","number"],
      ["rounding","Pembulatan harga rekomendasi (Rp)","number"]
    ];
    const listNames={incomeCategories:"Kategori pemasukan",expenseCategories:"Kategori pengeluaran",paymentMethods:"Metode pembayaran",attendanceStatuses:"Status absensi",months:"Bulan",units:"Satuan",transactionTypes:"Jenis transaksi",mutationTypes:"Jenis mutasi",menuCategories:"Kategori menu",years:"Tahun"};
    return `${header("Pengaturan", "Sesuaikan aturan usaha dan pilihan yang digunakan di formulir operasional.")}
      <form class="card card-pad settings-form" id="settings-form"><div class="settings-intro"><div class="metric-icon">⚙</div><div><h2>Aturan operasional</h2><p class="card-description">Perubahan akan langsung diterapkan pada kalkulasi dashboard.</p></div></div><div class="form-grid settings-grid">${keys.map(([key,label,type])=>`<div class="field"><label for="setting-${key}">${label}</label><input id="setting-${key}" name="${key}" type="${type}" ${type==="number"?'step="any" min="0"':""} value="${esc(s[key])}"></div>`).join("")}</div><div class="settings-intro settings-list-heading"><div><h2>Daftar pilihan</h2><p class="card-description">Satu pilihan per baris. Daftar ini digunakan pada dropdown modul.</p></div></div><div class="form-grid">${Object.entries(listNames).map(([key,label])=>`<div class="field"><label for="list-${key}">${label}</label><textarea id="list-${key}" name="list-${key}" rows="3">${esc((lists[key]||[]).join("\n"))}</textarea></div>`).join("")}</div><div class="modal-actions"><button class="button button-dark" type="submit">Simpan pengaturan</button></div></form>`;
  }
  function renderGuide() {
    const cards=[
      ["01","Siapkan data dasar","Mulai dengan mengisi nama usaha, hari kerja, aturan potongan, dan pembulatan harga di Pengaturan. Tambahkan master barang dan data karyawan sebelum operasional."],
      ["02","Catat operasional","Catat pemasukan dan pengeluaran di Transaksi. Tambahkan stok masuk atau keluar di Mutasi. Untuk stok opname, ubah jumlah fisik pada halaman Stok."],
      ["03","Atur menu dan resep","Daftarkan menu, lalu isi setiap bahan dan takaran per porsi di Gramasi. HPP, harga rekomendasi, margin, dan alarm stok menu dihitung otomatis."],
      ["04","Kelola absensi dan gaji","Cukup masukkan karyawan yang izin, sakit, atau alpa. Rekap gaji menyesuaikan periode yang dipilih, hari kerja, tunjangan, dan aturan potongan."],
      ["05","Baca ringkasan","Pilih tahun dan bulan pada Ringkasan untuk memperbarui angka keuangan, grafik, tren pemasukan harian, dan daftar alarm."],
      ["06","Simpan dan pindahkan data","Data tersimpan pada browser/perangkat ini. Gunakan Impor Excel untuk memuat workbook dan Ekspor Excel untuk mengunduh salinan terbaru."]
    ];
    return `${header("Panduan singkat", "Cara menggunakan dashboard operasional Kedai Soejiwa.")}<div class="guide-grid">${cards.map(([n,title,body])=>`<article class="card guide-card"><div class="step-number">${n}</div><h2>${title}</h2><p>${body}</p></article>`).join("")}<article class="card guide-card"><div class="step-number">i</div><h2>Catatan perhitungan</h2><ul><li>Laba kotor = pemasukan − pengeluaran (belum termasuk gaji).</li><li>Laba bersih = laba kotor − gaji bersih karyawan.</li><li>Stok sistem = stok awal + mutasi masuk − mutasi keluar.</li><li>Alarm stok dan rekomendasi harga mengikuti Pengaturan.</li></ul></article></div>`;
  }
  function render() {
    renderNav();
    const labels={overview:"Ringkasan", Pengaturan:"Pengaturan",Panduan:"Panduan"};
    document.getElementById("breadcrumb-current").textContent=labels[page]||definitions[page]?.title||page;
    const content=document.getElementById("content");
    if(page==="overview") content.innerHTML=renderOverview();
    else if(page==="Pengaturan") content.innerHTML=renderSettings();
    else if(page==="Panduan") content.innerHTML=renderGuide();
    else content.innerHTML=renderDataPage(page);
    bindContent();
  }
  function bindContent() {
    document.querySelectorAll("[data-page]").forEach(node=>node.addEventListener("click",()=>setPage(node.dataset.page)));
    const year=document.getElementById("year-filter"),month=document.getElementById("month-filter");
    if(year) year.addEventListener("change",()=>{selectedYear=Number(year.value);render();});
    if(month) month.addEventListener("change",()=>{selectedMonth=Number(month.value);render();});
    const searchBox=document.getElementById("table-search");
    if(searchBox) searchBox.addEventListener("input",()=>{search=searchBox.value;visibleRows=10;const pos=searchBox.selectionStart;render();const next=document.getElementById("table-search");next.focus();next.setSelectionRange(pos,pos);});
    document.getElementById("show-more")?.addEventListener("click",()=>{visibleRows+=10;render();});
    document.querySelectorAll("[data-action]").forEach(button=>button.addEventListener("click",()=>handleAction(button)));
    document.getElementById("settings-form")?.addEventListener("submit",saveSettings);
  }
  function handleAction(button) {
    const sheet=button.dataset.sheet,action=button.dataset.action,index=Number(button.dataset.index);
    if(action==="sale") { openSaleForm(); return; }
    if(action==="add") openForm(sheet,null);
    if(action==="edit") openForm(sheet,index);
    if(action==="delete") {
      const row=state.sheets[sheet][index];
      if(!row||!window.confirm(`Hapus ${definitions[sheet].singular} "${row[definitions[sheet].fields[0].key]||""}"?`)) return;
      state.sheets[sheet].splice(index,1);persist();render();toast("Data berhasil dihapus.");
    }
  }
  function formMarkup(sheet,index) {
    const def=definitions[sheet];
    const source=state.sheets[sheet][index]||{};
    const row=sheet==="Stok"?source:source;
    return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><div class="eyebrow">${index==null?"TAMBAH DATA":"UBAH DATA"}</div><h2 id="modal-title">${index==null?"Tambah":"Ubah"} ${def.singular}</h2></div><button class="modal-close" type="button" aria-label="Tutup">×</button></div><form id="record-form" data-sheet="${sheet}" data-index="${index==null?"":index}"><div class="form-grid">${def.fields.map(field=>{
      let value=row[field.key]??"";
      if(sheet==="Stok"&&field.key==="Stok Fisik (Opname)"&&value==null)value="";
      if(field.key==="Tanggal"&&!value)value=todayISO();
      if(field.type==="select"){
        const opts=optionValues(field.options);
        return `<div class="field"><label for="field-${field.key}">${field.label}</label><select id="field-${field.key}" name="${esc(field.key)}"><option value="">Pilih ${field.label.toLowerCase()}</option>${opts.map(o=>`<option value="${esc(o)}"${String(value)===String(o)?" selected":""}>${esc(o)}</option>`).join("")}</select></div>`;
      }
      const inputType=field.type==="percent"?"number":field.type;
      const inputValue=field.type==="percent"?num(value)*100:value;
      const step=field.type==="number"||field.type==="percent"?"step=\"any\"":"";
      const hint=field.type==="percent"?"<small class=\"field-hint\">Masukkan angka persen, misalnya 60 untuk 60%.</small>":"";
      return `<div class="field"><label for="field-${field.key}">${field.label}</label><input id="field-${field.key}" name="${esc(field.key)}" type="${inputType}" ${step} value="${esc(inputValue)}" ${field.type==="number"?"min=\"0\"":""}>${hint}</div>`;
    }).join("")}</div><div class="modal-actions"><button type="button" class="button button-quiet modal-cancel">Batal</button><button class="button button-dark" type="submit">Simpan data</button></div></form></div>`;
  }
  function openForm(sheet,index) {
    const layer=document.getElementById("modal-layer");
    layer.innerHTML=formMarkup(sheet,index);layer.classList.add("open");layer.setAttribute("aria-hidden","false");
    layer.querySelector(".modal-close").addEventListener("click",closeModal);
    layer.querySelector(".modal-cancel").addEventListener("click",closeModal);
    layer.addEventListener("click",event=>{if(event.target===layer)closeModal();});
    layer.querySelector("#record-form").addEventListener("submit",event=>saveRecord(event,sheet,index));
    layer.querySelector("input,select")?.focus();
  }
  function openSaleForm() {
    const layer=document.getElementById("modal-layer");
    const menus=getSheet("Menu").map(m=>m["Nama Menu"]).filter(Boolean);
    layer.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><div class="eyebrow">PENJUALAN</div><h2 id="modal-title">Catat penjualan menu</h2></div><button class="modal-close" type="button" aria-label="Tutup">×</button></div><form id="sale-form"><div class="form-grid"><div class="field"><label for="sale-date">Tanggal</label><input id="sale-date" name="date" type="date" value="${todayISO()}"></div><div class="field"><label for="sale-menu">Menu</label><select id="sale-menu" name="menu"><option value="">Pilih menu</option>${menus.map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join("")}</select></div><div class="field"><label for="sale-qty">Jumlah porsi terjual</label><input id="sale-qty" name="qty" type="number" min="1" step="1" value="1"><small class="field-hint">Bahan sesuai resep otomatis dikurangi lewat mutasi Keluar.</small></div></div><div class="modal-actions"><button type="button" class="button button-quiet modal-cancel">Batal</button><button class="button button-dark" type="submit">Simpan penjualan</button></div></form></div>`;
    layer.classList.add("open");layer.setAttribute("aria-hidden","false");
    layer.querySelector(".modal-close").addEventListener("click",closeModal);
    layer.querySelector(".modal-cancel").addEventListener("click",closeModal);
    layer.addEventListener("click",event=>{if(event.target===layer)closeModal();});
    layer.querySelector("#sale-form").addEventListener("submit",saveSale);
    layer.querySelector("select")?.focus();
  }
  function saveSale(event) {
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const date=data.get("date"),menu=data.get("menu"),qty=Math.floor(num(data.get("qty")));
    if(!date||!menu||qty<1){toast("Lengkapi tanggal, menu, dan jumlah porsi.",true);return;}
    const recipe=getSheet("Gramasi").filter(r=>r["Menu"]===menu);
    if(!recipe.length){toast("Menu ini belum punya resep di Gramasi & resep.",true);return;}
    const stocks=stockRows();
    const lacking=recipe.filter(r=>{const st=stocks.find(x=>x["Kode"]===r["Kode Bahan"]);return !st||num(st["Stok Sistem"])<num(r["Takaran / Porsi"])*qty;});
    if(lacking.length&&!window.confirm(`Stok tidak cukup untuk: ${lacking.map(r=>r["Nama Bahan"]||r["Kode Bahan"]).join(", ")}. Tetap catat penjualan?`)) return;
    const entries=recipe.map(r=>{
      const st=stocks.find(x=>x["Kode"]===r["Kode Bahan"]);
      return {"Tanggal":date,"Kode Barang":r["Kode Bahan"],"Nama Barang":(st&&st["Nama Barang"])||r["Nama Bahan"]||"","Jenis":"Keluar","Jumlah":num(r["Takaran / Porsi"])*qty,"Keterangan":`Penjualan: ${menu} ×${qty}`};
    });
    state.sheets.Mutasi=state.sheets.Mutasi||[];
    state.sheets.Mutasi.unshift(...entries);
    persist();closeModal();render();toast(`Penjualan dicatat. ${entries.length} bahan dikurangi dari stok.`);
  }
  function closeModal() { const layer=document.getElementById("modal-layer");layer.classList.remove("open");layer.setAttribute("aria-hidden","true");layer.innerHTML=""; }
  function saveRecord(event,sheet,index) {
    event.preventDefault();
    const data=new FormData(event.currentTarget),record={};
    definitions[sheet].fields.forEach(field=>{
      let value=data.get(field.key);
      if(value==null) value="";
      if(field.type==="number") value=value===""?"":Number(value);
      if(field.type==="percent") value=value===""?"":Number(value)/100;
      record[field.key]=value;
    });
    if(sheet==="Stok") {
      const exists=getSheet(sheet).some((item,i)=>item.Kode===record.Kode&&i!==index);
      if(exists){toast("Kode barang sudah digunakan.",true);return;}
      const source=getSheet(sheet)[index]||{};
      record["Stok Fisik (Opname)"]=record["Stok Fisik (Opname)"]===""?source["Stok Fisik (Opname)"]:record["Stok Fisik (Opname)"];
    }
    if(sheet==="Karyawan"&&getSheet(sheet).some((item,i)=>item.ID===record.ID&&i!==index)){toast("ID karyawan sudah digunakan.",true);return;}
    if(sheet==="Mutasi") record["Nama Barang"]=stockRows().find(item=>item.Kode===record["Kode Barang"])?.["Nama Barang"]||"";
    if(sheet==="Absensi") record.Nama=getSheet("Karyawan").find(item=>item.ID===record["ID Karyawan"])?.Nama||"";
    if(sheet==="Gramasi") {
      const stock=stockRows().find(item=>item.Kode===record["Kode Bahan"]);
      if(stock){record["Nama Bahan"]=stock["Nama Barang"];record.Satuan=stock.Satuan;record["Harga / Satuan (Rp)"]=stock["Harga / Satuan (Rp)"];record["Biaya Bahan (Rp)"]=num(record["Takaran / Porsi"])*num(stock["Harga / Satuan (Rp)"]);}
    }
    const rows=state.sheets[sheet];
    if(index==null) rows.unshift(record); else rows[index]={...rows[index],...record};
    persist();closeModal();render();toast(index==null?"Data berhasil ditambahkan.":"Perubahan berhasil disimpan.");
  }
  function saveSettings(event) {
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    ["businessName","workingDays","leavePercent","sickPercent","absentPercent","criticalPortions","rounding"].forEach(key=>{
      const value=data.get(key);
      state.settings[key]=key==="businessName"?String(value).trim():Number(value);
    });
    Object.keys(state.settings.lists).forEach(key=>{
      const value=data.get(`list-${key}`);
      if(value!==null) state.settings.lists[key]=String(value).split(/\r?\n/).map(v=>v.trim()).filter(Boolean).map(v=>key==="years"?Number(v):v);
    });
    persist();render();toast("Pengaturan berhasil disimpan.");
  }
  function serializeExport() {
    const book=XLSX.utils.book_new();
    const sheets={...state.sheets};
    sheets["Stok"]=stockRows();
    sheets["Gramasi"]=getSheet("Gramasi").map(r=>computeRow("Gramasi",r));
    sheets["Menu"]=menuRows();
    sheets["Gaji"]=payrollRows(selectedYear,selectedMonth);
    const totals=periodTotals(selectedYear,selectedMonth);
    sheets["Dashboard"]=[{"Periode":`${monthNames[selectedMonth-1]} ${selectedYear}`,"Total Pemasukan":totals.income,"Total Pengeluaran":totals.expense,"Laba Kotor":totals.gross,"Total Gaji":totals.payroll,"Laba Bersih":totals.net}];
    Object.entries(sheets).forEach(([name,rows])=>{
      const ws=XLSX.utils.json_to_sheet((rows||[]).map(({__sourceIndex,...row})=>row));
      XLSX.utils.book_append_sheet(book,ws,name.slice(0,31));
    });
    const settingsRows=[
      ["Pengaturan", "Nilai"],
      ["Nama Usaha",state.settings.businessName],["Hari kerja per bulan",state.settings.workingDays],
      ["Potongan Izin (% gaji harian)",state.settings.leavePercent],["Potongan Sakit (% gaji harian)",state.settings.sickPercent],
      ["Potongan Alpa (% gaji harian)",state.settings.absentPercent],["Alarm porsi kritis",state.settings.criticalPortions],
      ["Pembulatan harga rekomendasi",state.settings.rounding],...Object.entries(state.settings.lists).map(([key,value])=>[key,value.join(", ")])
    ];
    XLSX.utils.book_append_sheet(book,XLSX.utils.aoa_to_sheet(settingsRows),"Pengaturan");
    return book;
  }
  function doExport() {
    if(!window.XLSX){toast("Library Excel belum tersedia. Periksa koneksi internet lalu coba lagi.",true);return;}
    try {XLSX.writeFile(serializeExport(),`Dashboard-Kedai-Soejiwa-${selectedYear}-${String(selectedMonth).padStart(2,"0")}.xlsx`);toast("File Excel berhasil diunduh.");}
    catch(error){console.error(error);toast(`Ekspor gagal: ${error.message}`,true);}
  }
  function findHeader(rows, expected) {
    const target=expected[0];
    return rows.findIndex(row=>row.some(cell=>String(cell||"").trim()===target));
  }
  function readRowsFromSheet(workbook,sheet,expected) {
    const ws=workbook.Sheets[sheet];
    if(!ws)return [];
    const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:"",raw:true});
    const headIndex=findHeader(rows,expected);
    if(headIndex<0)return [];
    const headers=rows[headIndex].map(v=>String(v||"").trim());
    return rows.slice(headIndex+1).filter(row=>row.some(cell=>cell!==""&&cell!=null)).map(row=>{
      const item={};
      headers.forEach((name,i)=>{
        const value=row[i]??"";
        item[name]=value instanceof Date?dateToISO(value):value;
      });
      return item;
    });
  }
  function importWorkbook(file) {
    if(!window.XLSX){toast("Pembaca Excel tidak tersedia. Periksa koneksi internet.",true);return;}
    const reader=new FileReader();
    reader.onerror=()=>toast("File tidak dapat dibaca.",true);
    reader.onload=event=>{
      try {
        const workbook=XLSX.read(event.target.result,{type:"array",cellDates:true});
        const required=Object.keys(definitions);
        const imported={};
        required.forEach(sheet=>{
          imported[sheet]=readRowsFromSheet(workbook,sheet,definitions[sheet].fields.map(f=>f.key));
        });
        if(!imported.Transaksi.length&&!imported.Stok.length){toast("Workbook tidak memiliki sheet Transaksi atau Stok yang dikenali.",true);return;}
        required.forEach(sheet=>{if(imported[sheet].length)state.sheets[sheet]=imported[sheet];});
        const config=workbook.Sheets.Pengaturan;
        if(config){
          const rows=XLSX.utils.sheet_to_json(config,{header:1,defval:""});
          const mapping={"Nama Usaha":"businessName","Hari kerja per bulan":"workingDays","Potongan Izin (% gaji harian)":"leavePercent","Potongan Sakit (% gaji harian)":"sickPercent","Potongan Alpa (% gaji harian)":"absentPercent","Alarm porsi kritis (jika porsi tersedia <)":"criticalPortions","Pembulatan harga rekomendasi (Rp)":"rounding"};
          rows.forEach(row=>{if(mapping[row[0]]&&row[1]!=="")state.settings[mapping[row[0]]]=row[1];});
        }
        persist();selectedYear=Number(String(getSheet("Transaksi")[0]?.Tanggal||"2026").slice(0,4))||2026;render();toast("Workbook berhasil diimpor dan disimpan di browser.");
      }catch(error){console.error(error);toast(`Impor gagal: ${error.message}`,true);}
    };
    reader.readAsArrayBuffer(file);
  }
  document.getElementById("current-date").textContent=new Date().toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  document.getElementById("menu-toggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
  document.getElementById("import-button").addEventListener("click",()=>document.getElementById("file-input").click());
  document.getElementById("file-input").addEventListener("change",event=>{const file=event.target.files?.[0];if(file)importWorkbook(file);event.target.value="";});
  document.getElementById("export-button").addEventListener("click",doExport);
  document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();});

  const fsKey="soejiwa-font-scale";
  let fontScale=parseFloat(localStorage.getItem(fsKey))||1;
  const applyFont=()=>{document.documentElement.style.setProperty("--fs",fontScale);localStorage.setItem(fsKey,fontScale);};
  document.getElementById("font-smaller").addEventListener("click",()=>{fontScale=Math.max(.8,+(fontScale-.1).toFixed(1));applyFont();});
  document.getElementById("font-larger").addEventListener("click",()=>{fontScale=Math.min(1.8,+(fontScale+.1).toFixed(1));applyFont();});
  applyFont();

  addThemeButton();
  render();
})();