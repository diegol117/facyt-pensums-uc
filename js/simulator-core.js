// js/simulator-core.js
(function () {
  const config = window.CAREER_CONFIG;
  if (!config || !Array.isArray(config.curriculumData)) {
    console.error("CAREER_CONFIG no está definido o no contiene curriculumData.");
    return;
  }

  const curriculumData = config.curriculumData;
  const EXPORT_SCHEMA_SIGNATURE = config.excel.signature;
  const EXPORT_SHEET_NAME = config.excel.sheetName;
  const EXPECTED_HEADERS = [
    "Semestre",
    "Código",
    "Asignatura",
    "Tipo",
    "Clasificación",
    "HT",
    "HP",
    "HL",
    "Total Horas",
    "U.C.",
    "Estado"
  ];

  // Mapa rápido de asignaturas válidas del pensum
  const validSubjectsMap = new Map();
  curriculumData.forEach(sem => {
    sem.subjects.forEach(sub => {
      validSubjectsMap.set(sub.code.toUpperCase(), {
        ...sub,
        semester: sem.semester,
        semesterName: sem.name
      });
    });
  });

  // Calcular totales globales automáticamente
  const globalTotals = (() => {
    let totalUC = 0;
    let totalHours = 0;
    let totalSubjects = 0;
    const typeCounts = { Propia: 0, Familiar: 0, "Afín": 0, Requisito: 0 };

    curriculumData.forEach(sem => {
      sem.subjects.forEach(sub => {
        totalUC += Number(sub.uc) || 0;
        totalHours += Number(sub.totalHours) || 0;
        totalSubjects += 1;
        if (Object.prototype.hasOwnProperty.call(typeCounts, sub.type)) {
          typeCounts[sub.type] += 1;
        }
      });
    });

    return {
      semesters: curriculumData.length,
      totalUC,
      totalHours,
      totalSubjects,
      typeCounts
    };
  })();

  // Estado de la aplicación
  const state = {
    searchQuery: "",
    selectedSemester: "ALL",
    selectedType: "ALL",
    approvedCodes: new Set(JSON.parse(localStorage.getItem(config.storageKey) || "[]"))
  };

  // Referencias DOM
  const curriculumGrid = document.getElementById("curriculum-grid");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const semesterFiltersContainer = document.getElementById("semester-filters");
  const typeButtons = document.querySelectorAll(".type-btn");
  const modal = document.getElementById("subject-modal");
  const modalBody = document.getElementById("modal-body");
  const xlsxFileInput = document.getElementById("xlsx-file-input");

  // Resuelve códigos de prelación a nombres de asignaturas o devuelve "No tiene"
  function formatPrereqText(subject) {
    const raw = (subject && subject.prereq ? String(subject.prereq) : "").trim();
    if (!raw || /^(no posee|no tiene|ninguna|-)$/i.test(raw)) {
      return "No tiene";
    }

    const resolved = raw.replace(/\b[A-Z]{2,4}\d{3}\b/gi, (match) => {
      const code = match.toUpperCase();
      const found = validSubjectsMap.get(code);
      return found ? found.name : match;
    });

    return resolved.trim() || "No tiene";
  }

  // Hidratar textos institucionales y métricas estáticas desde la configuración
  function hydrateCareerMetadata() {
    const inst = config.institution;
    const careerTitleFull = `${inst.degreeName} ${inst.careerTitle}`;
    document.title = `${careerTitleFull} — Pensum y Prelaciones | ${inst.university}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `Pensum y prelaciones de ${careerTitleFull} (${inst.university}, FACYT): requisitos previos, asignaturas, U.C. y horas. ${inst.description} Total: ${globalTotals.totalUC} U.C. en ${globalTotals.semesters} semestres.`
      );
    }

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink && config.id) {
      const slug = config.id.includes("matematica") ? "matematica"
        : config.id.includes("fisica") ? "fisica"
        : config.id.includes("quimica") ? "quimica"
        : config.id.includes("biologia") ? "biologia"
        : config.id.includes("computacion") ? "computacion"
        : "";
      if (slug) {
        canonicalLink.setAttribute(
          "href",
          `https://diegol117.github.io/facyt-pensums-uc/simulador.html?carrera=${slug}`
        );
      }
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText("meta-university", inst.university);
    setText("meta-faculty", inst.faculty);
    setText("meta-degree-prefix", inst.degreeName);
    setText("meta-career-title", inst.careerTitle);
    setText("meta-description", inst.description);
    setText("meta-cnu", inst.cnuCode);
    setText("meta-approval", inst.approval);
    setText("meta-semesters-count", globalTotals.semesters);
    setText("meta-total-uc", globalTotals.totalUC);
    setText("meta-total-hours", globalTotals.totalHours);
    setText("meta-count-propia", globalTotals.typeCounts.Propia);
    setText("meta-count-familiar", globalTotals.typeCounts.Familiar);
    setText("meta-count-afin-req", `${globalTotals.typeCounts["Afín"]} Afín / ${globalTotals.typeCounts.Requisito} Req`);
    setText("footer-org", `${inst.university} • ${inst.faculty} • ${inst.department}`);
    setText("footer-legal", inst.footerNote);

    const pdfBtn = document.getElementById("btn-download-pdf");
    const pdfPath = config.excel && config.excel.pdfPath ? config.excel.pdfPath : "";
    if (pdfBtn) {
      if (pdfPath) {
        pdfBtn.href = pdfPath;
        pdfBtn.setAttribute("download", pdfPath.split("/").pop());
        pdfBtn.classList.remove("pointer-events-none", "opacity-50");
      } else {
        pdfBtn.href = "#";
        pdfBtn.removeAttribute("download");
        pdfBtn.classList.add("pointer-events-none", "opacity-50");
      }
    }
  }

  // Notificaciones Toast
  function showToast(title, message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");

    const styles = {
      success: "bg-slate-900/95 border-emerald-500/50 text-emerald-300 shadow-emerald-950/50",
      error: "bg-slate-900/95 border-rose-500/50 text-rose-300 shadow-rose-950/50",
      info: "bg-slate-900/95 border-cyan-500/50 text-cyan-300 shadow-cyan-950/50"
    };

    const icons = {
      success: `<svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
      error: `<svg class="w-5 h-5 text-rose-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
      info: `<svg class="w-5 h-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
    };

    toast.className = `pointer-events-auto max-w-sm w-full glass-panel border ${styles[type]} rounded-xl p-4 shadow-2xl flex items-start gap-3 transition-all duration-300 transform translate-y-2 opacity-0`;
    toast.innerHTML = `
      ${icons[type]}
      <div class="flex-1 text-xs">
        <p class="font-bold text-white text-sm mb-0.5">${title}</p>
        <p class="text-slate-300 leading-relaxed">${message}</p>
      </div>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove("translate-y-2", "opacity-0");
    });

    setTimeout(() => {
      toast.classList.add("translate-y-2", "opacity-0");
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // Exportar XLSX con diseño moderno y elegante
  function exportToXLSX() {
    if (typeof XLSX === "undefined") {
      showToast("Error de librería", "No se pudo cargar el módulo generador de Excel.", "error");
      return;
    }

    let approvedUC = 0;
    let approvedSubj = 0;
    let approvedHours = 0;

    curriculumData.forEach(sem => {
      sem.subjects.forEach(sub => {
        if (state.approvedCodes.has(sub.code)) {
          approvedUC += Number(sub.uc) || 0;
          approvedSubj += 1;
          approvedHours += Number(sub.totalHours) || 0;
        }
      });
    });

    const pct = globalTotals.totalSubjects > 0
      ? Math.round((approvedSubj / globalTotals.totalSubjects) * 100)
      : 0;
    const exportDate = new Date().toLocaleDateString("es-VE", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });

    const borderThin = {
      top: { style: "thin", color: { rgb: "CBD5E1" } },
      bottom: { style: "thin", color: { rgb: "CBD5E1" } },
      left: { style: "thin", color: { rgb: "CBD5E1" } },
      right: { style: "thin", color: { rgb: "CBD5E1" } }
    };

    const titleStyle = {
      font: { name: "Calibri", sz: 14, bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "0F172A" } },
      alignment: { horizontal: "left", vertical: "center", indent: 1 }
    };

    const subtitleStyle = {
      font: { name: "Calibri", sz: 10, color: { rgb: "E2E8F0" } },
      fill: { fgColor: { rgb: "1E293B" } },
      alignment: { horizontal: "left", vertical: "center", indent: 1 }
    };

    const metaSignatureStyle = {
      font: { name: "Calibri", sz: 8, color: { rgb: "64748B" } },
      fill: { fgColor: { rgb: "1E293B" } },
      alignment: { horizontal: "right", vertical: "center" }
    };

    const summaryHeaderStyle = {
      font: { name: "Calibri", sz: 9, bold: true, color: { rgb: "475569" } },
      fill: { fgColor: { rgb: "F1F5F9" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: borderThin
    };

    const summaryValueStyle = {
      font: { name: "Calibri", sz: 12, bold: true, color: { rgb: "0F172A" } },
      fill: { fgColor: { rgb: "FFFFFF" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: borderThin
    };

    const tableHeaderStyle = {
      font: { name: "Calibri", sz: 10, bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "0369A1" } },
      alignment: { horizontal: "center", vertical: "center" },
      border: borderThin
    };

    const wsData = [];
    const inst = config.institution;

    const row0 = Array(11).fill({ v: "", s: titleStyle });
    row0[0] = {
      v: `${inst.university.toUpperCase()} • ${inst.careerTitle.toUpperCase()}`,
      s: titleStyle
    };
    wsData.push(row0);

    const row1 = Array(11).fill({ v: "", s: subtitleStyle });
    row1[0] = {
      v: `Pensum y Prelaciones — Control de Avance Curricular (C.N.U. ${inst.cnuCode} | Fecha: ${exportDate})`,
      s: subtitleStyle
    };
    row1[10] = { v: EXPORT_SCHEMA_SIGNATURE, s: metaSignatureStyle };
    wsData.push(row1);

    wsData.push(Array(11).fill({ v: "" }));

    const row3 = Array(11).fill({ v: "" });
    row3[1] = { v: "U.C. APROBADAS", s: summaryHeaderStyle };
    row3[2] = { v: "ASIGNATURAS COMPLETADAS", s: summaryHeaderStyle };
    row3[4] = { v: "PORCENTAJE DE AVANCE", s: summaryHeaderStyle };
    row3[6] = { v: "HORAS SEM. APROBADAS", s: summaryHeaderStyle };
    wsData.push(row3);

    const row4 = Array(11).fill({ v: "" });
    row4[1] = { v: `${approvedUC} / ${globalTotals.totalUC}`, s: summaryValueStyle };
    row4[2] = { v: `${approvedSubj} / ${globalTotals.totalSubjects}`, s: summaryValueStyle };
    row4[4] = {
      v: `${pct}%`,
      s: { ...summaryValueStyle, font: { ...summaryValueStyle.font, color: { rgb: "059669" } } }
    };
    row4[6] = { v: `${approvedHours} hrs`, s: summaryValueStyle };
    wsData.push(row4);

    wsData.push(Array(11).fill({ v: "" }));
    wsData.push(EXPECTED_HEADERS.map(h => ({ v: h, s: tableHeaderStyle })));

    let rowIndex = 0;
    curriculumData.forEach(sem => {
      sem.subjects.forEach(sub => {
        const isCompleted = state.approvedCodes.has(sub.code);
        const isEven = rowIndex % 2 === 0;
        const rowBg = isCompleted ? "DCFCE7" : (isEven ? "FFFFFF" : "F8FAFC");
        const textColor = isCompleted ? "065F46" : "1E293B";

        const baseCellStyle = {
          font: { name: "Calibri", sz: 10, bold: isCompleted, color: { rgb: textColor } },
          fill: { fgColor: { rgb: rowBg } },
          border: borderThin,
          alignment: { vertical: "center" }
        };

        const centerStyle = { ...baseCellStyle, alignment: { horizontal: "center", vertical: "center" } };
        const leftStyle = { ...baseCellStyle, alignment: { horizontal: "left", vertical: "center", indent: 1 } };
        const statusStyle = {
          font: { name: "Calibri", sz: 10, bold: true, color: { rgb: isCompleted ? "047857" : "64748B" } },
          fill: { fgColor: { rgb: isCompleted ? "BBF7D0" : rowBg } },
          border: borderThin,
          alignment: { horizontal: "center", vertical: "center" }
        };

        wsData.push([
          { v: `${sem.semester}° Semestre`, s: centerStyle },
          { v: sub.code, s: { ...centerStyle, font: { ...centerStyle.font, bold: true } } },
          { v: sub.name, s: leftStyle },
          { v: sub.type, s: centerStyle },
          { v: sub.classification, s: centerStyle },
          { v: sub.theory, s: centerStyle },
          { v: sub.practice, s: centerStyle },
          { v: sub.lab, s: centerStyle },
          { v: sub.totalHours, s: centerStyle },
          { v: sub.uc, s: { ...centerStyle, font: { ...centerStyle.font, bold: true } } },
          { v: isCompleted ? "Completada" : "Pendiente", s: statusStyle }
        ]);

        rowIndex++;
      });
    });

    const ws = XLSX.utils.aoa_to_sheet(wsData);
    ws["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 10 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 9 } },
      { s: { r: 3, c: 2 }, e: { r: 3, c: 3 } },
      { s: { r: 4, c: 2 }, e: { r: 4, c: 3 } },
      { s: { r: 3, c: 4 }, e: { r: 3, c: 5 } },
      { s: { r: 4, c: 4 }, e: { r: 4, c: 5 } },
      { s: { r: 3, c: 6 }, e: { r: 3, c: 7 } },
      { s: { r: 4, c: 6 }, e: { r: 4, c: 7 } }
    ];

    ws["!cols"] = [
      { wch: 15 }, { wch: 13 }, { wch: 36 }, { wch: 13 }, { wch: 15 },
      { wch: 7 },  { wch: 7 },  { wch: 7 },  { wch: 13 }, { wch: 9 }, { wch: 16 }
    ];

    ws["!rows"] = [
      { hpt: 28 }, { hpt: 20 }, { hpt: 10 }, { hpt: 20 }, { hpt: 24 }, { hpt: 10 }, { hpt: 24 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, EXPORT_SHEET_NAME);

    const fileName = `${config.excel.filePrefix}_${exportDate.replace(/\//g, "-")}.xlsx`;
    XLSX.writeFile(wb, fileName);

    showToast("Exportación exitosa", `Se descargó "${fileName}" con ${approvedSubj} materias completadas.`, "success");
  }

  // Importar y validar estrictamente el archivo XLSX exportado para esta carrera
  function handleImportXLSX(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = "";

    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      showToast("Formato inválido", "Solo se admiten archivos con extensión .xlsx generados por esta aplicación.", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        if (!workbook.SheetNames.includes(EXPORT_SHEET_NAME)) {
          throw new Error("La hoja de cálculo no corresponde a esta carrera ni al formato exportado.");
        }

        const worksheet = workbook.Sheets[EXPORT_SHEET_NAME];
        const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "" });

        if (!rows[1] || String(rows[1][10]).trim() !== EXPORT_SCHEMA_SIGNATURE) {
          throw new Error("Firma de archivo no válida o perteneciente a otra carrera/versión.");
        }

        const headerRow = rows[6];
        if (!headerRow || headerRow.length < EXPECTED_HEADERS.length) {
          throw new Error("La estructura de columnas del archivo ha sido alterada.");
        }

        for (let i = 0; i < EXPECTED_HEADERS.length; i++) {
          if (String(headerRow[i]).trim() !== EXPECTED_HEADERS[i]) {
            throw new Error(`Encabezado inválido en columna ${i + 1}: se esperaba "${EXPECTED_HEADERS[i]}".`);
          }
        }

        const dataRows = rows.slice(7).filter(r => r.some(cell => String(cell).trim() !== ""));
        if (dataRows.length !== validSubjectsMap.size) {
          throw new Error("El número de asignaturas en el archivo no coincide con el pensum configurado.");
        }

        const importedApproved = new Set();
        const seenCodes = new Set();

        for (const row of dataRows) {
          const code = String(row[1]).trim().toUpperCase();
          const status = String(row[10]).trim().toLowerCase();

          if (!validSubjectsMap.has(code) || seenCodes.has(code)) {
            throw new Error(`Código de asignatura desconocido o duplicado: "${code}".`);
          }
          seenCodes.add(code);

          if (status === "completada") {
            importedApproved.add(code);
          } else if (status !== "pendiente") {
            throw new Error(`Estado no reconocido ("${row[10]}") para la asignatura ${code}.`);
          }
        }

        state.approvedCodes = importedApproved;
        updateStats();
        renderCurriculum();

        showToast(
          "Importación completada",
          `Se cargaron correctamente ${importedApproved.size} asignaturas completadas desde el archivo.`,
          "success"
        );
      } catch (err) {
        showToast("Archivo rechazado", err.message || "El archivo no cumple con el formato exportado requerido.", "error");
      }
    };

    reader.onerror = function () {
      showToast("Error de lectura", "No se pudo leer el archivo seleccionado.", "error");
    };

    reader.readAsArrayBuffer(file);
  }

  function initSemesterButtons() {
    curriculumData.forEach(sem => {
      const btn = document.createElement("button");
      btn.dataset.sem = sem.semester;
      btn.className = "sem-btn shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900/90 text-slate-300 hover:bg-slate-800 border border-slate-700/70 transition";
      btn.textContent = `${sem.semester}° Sem`;
      semesterFiltersContainer.appendChild(btn);
    });

    document.querySelectorAll(".sem-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sem-btn").forEach(b => {
          b.classList.remove("active", "bg-indigo-500", "text-white");
          b.classList.add("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");
        });
        btn.classList.add("active", "bg-indigo-500", "text-white");
        btn.classList.remove("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");
        state.selectedSemester = btn.dataset.sem;
        renderCurriculum();
      });
    });
  }

  function getTypeBadgeStyle(type) {
    switch (type) {
      case "Propia":
        return "bg-cyan-500/15 text-cyan-300 border-cyan-500/30";
      case "Familiar":
        return "bg-indigo-500/15 text-indigo-300 border-indigo-500/30";
      case "Afín":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      case "Requisito":
        return "bg-amber-500/15 text-amber-300 border-amber-500/30";
      default:
        return "bg-slate-700/40 text-slate-300 border-slate-600/40";
    }
  }

  function updateStats() {
    localStorage.setItem(config.storageKey, JSON.stringify([...state.approvedCodes]));

    let approvedUC = 0;
    let approvedSubjects = 0;
    let approvedHours = 0;

    curriculumData.forEach(sem => {
      sem.subjects.forEach(sub => {
        if (state.approvedCodes.has(sub.code)) {
          approvedUC += Number(sub.uc) || 0;
          approvedSubjects += 1;
          approvedHours += Number(sub.totalHours) || 0;
        }
      });
    });

    const pct = globalTotals.totalSubjects > 0
      ? Math.round((approvedSubjects / globalTotals.totalSubjects) * 100)
      : 0;

    document.getElementById("stat-uc-approved").textContent = approvedUC;
    document.getElementById("stat-uc-total").textContent = globalTotals.totalUC;
    document.getElementById("stat-subj-approved").textContent = approvedSubjects;
    document.getElementById("stat-subj-total").textContent = globalTotals.totalSubjects;
    document.getElementById("stat-hours-approved").textContent = approvedHours;
    document.getElementById("progress-badge").textContent = `${pct}% Completado`;
    document.getElementById("progress-bar-fill").style.width = `${pct}%`;
  }

  function toggleApprove(code, event) {
    if (event) event.stopPropagation();
    if (state.approvedCodes.has(code)) {
      state.approvedCodes.delete(code);
    } else {
      state.approvedCodes.add(code);
    }
    updateStats();
    renderCurriculum();
  }

  function openSubjectModal(subject, semesterName) {
    const isApproved = state.approvedCodes.has(subject.code);
    const badgeStyle = getTypeBadgeStyle(subject.type);
    const prereqText = formatPrereqText(subject);

    modalBody.innerHTML = `
      <div class="flex items-center gap-2 mb-2">
        <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-300 border border-slate-700">
          ${subject.code}
        </span>
        <span class="text-xs font-semibold px-2.5 py-1 rounded-lg border ${badgeStyle}">
          ${subject.isRequirement ? "Requisito Obligatorio" : `Tipo: ${subject.type}`}
        </span>
      </div>

      <h2 class="text-xl sm:text-2xl font-bold text-white mb-1">${subject.name}</h2>
      <p class="text-xs text-slate-400 mb-5">${semesterName} • Clasificación: <strong class="text-slate-200">${subject.classification}</strong></p>

      <div class="flex items-center justify-between bg-slate-900/70 px-4 py-3 rounded-xl border border-slate-800/80 mb-4 text-sm gap-3">
        <span class="font-mono font-bold uppercase text-xs text-cyan-400 shrink-0">PRELACIÓN:</span>
        <span class="font-semibold text-white text-right">${prereqText}</span>
      </div>

      ${subject.isRequirement ? `
        <div class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-5">
          <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">Especificación del Requisito</h4>
          <p class="text-sm text-slate-200 leading-relaxed">${subject.reqDetails}</p>
        </div>
      ` : `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div class="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center">
            <span class="block text-[11px] text-slate-400 uppercase">Unid. Crédito</span>
            <span class="font-mono text-xl font-bold text-cyan-400">${subject.uc}</span>
          </div>
          <div class="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center">
            <span class="block text-[11px] text-slate-400 uppercase">Hrs. Teoría</span>
            <span class="font-mono text-xl font-bold text-white">${subject.theory}</span>
          </div>
          <div class="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center">
            <span class="block text-[11px] text-slate-400 uppercase">Hrs. Práctica</span>
            <span class="font-mono text-xl font-bold text-indigo-400">${subject.practice}</span>
          </div>
          <div class="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-center">
            <span class="block text-[11px] text-slate-400 uppercase">Hrs. Lab.</span>
            <span class="font-mono text-xl font-bold text-emerald-400">${subject.lab}</span>
          </div>
        </div>

        <div class="flex items-center justify-between bg-slate-900/60 px-4 py-3 rounded-xl border border-slate-800/80 mb-5 text-sm">
          <span class="text-slate-400">Total Horas Presenciales Semanales:</span>
          <span class="font-mono font-bold text-white">${subject.totalHours} horas</span>
        </div>
      `}

      <button
        type="button"
        id="modal-toggle-btn"
        class="w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition ${
          isApproved
            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
            : "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:opacity-95 shadow-lg shadow-cyan-500/20"
        }"
      >
        ${isApproved
          ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Asignatura Aprobada (Clic para desmarcar)`
          : `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Marcar como Aprobada`
        }
      </button>
    `;

    document.getElementById("modal-toggle-btn").addEventListener("click", () => {
      toggleApprove(subject.code);
      openSubjectModal(subject, semesterName);
    });

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function renderCurriculum() {
    curriculumGrid.innerHTML = "";
    const query = state.searchQuery.trim().toLowerCase();
    let visibleSemesters = 0;

    curriculumData.forEach(sem => {
      if (state.selectedSemester !== "ALL" && sem.semester !== parseInt(state.selectedSemester, 10)) {
        return;
      }

      const filteredSubjects = sem.subjects.filter(sub => {
        const matchesQuery = !query ||
          sub.code.toLowerCase().includes(query) ||
          sub.name.toLowerCase().includes(query);
        const matchesType = state.selectedType === "ALL" || sub.type === state.selectedType;
        return matchesQuery && matchesType;
      });

      if (filteredSubjects.length === 0) return;
      visibleSemesters++;

      const semTotalUC = sem.subjects.reduce((acc, s) => acc + (Number(s.uc) || 0), 0);
      const semApprovedUC = sem.subjects.reduce(
        (acc, s) => acc + (state.approvedCodes.has(s.code) ? (Number(s.uc) || 0) : 0),
        0
      );

      const semCard = document.createElement("div");
      semCard.className = "glass-panel rounded-2xl p-5 flex flex-col justify-between";

      const subjectsHTML = filteredSubjects.map(sub => {
        const isApproved = state.approvedCodes.has(sub.code);
        const badgeStyle = getTypeBadgeStyle(sub.type);
        const prereqText = formatPrereqText(sub);

        return `
          <div
            class="glass-card ${isApproved ? "approved" : ""} rounded-xl p-3.5 cursor-pointer relative group"
            data-code="${sub.code}"
          >
            <div class="flex items-start justify-between gap-2 mb-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-950/80 text-cyan-300 border border-slate-800">
                  ${sub.code}
                </span>
                <span class="text-[11px] font-medium px-2 py-0.5 rounded border ${badgeStyle}">
                  ${sub.type}
                </span>
                ${!sub.isRequirement ? `
                  <span class="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-300">
                    ${sub.classification}
                  </span>
                ` : ""}
              </div>

              <button
                type="button"
                data-toggle-code="${sub.code}"
                title="${isApproved ? "Desmarcar materia" : "Marcar como aprobada"}"
                class="w-6 h-6 rounded-lg flex items-center justify-center border transition shrink-0 ${
                  isApproved
                    ? "bg-emerald-500 border-emerald-400 text-slate-950 shadow-sm shadow-emerald-500/40"
                    : "bg-slate-900/80 border-slate-700 text-transparent hover:border-cyan-400"
                }"
              >
                <svg class="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                </svg>
              </button>
            </div>

            <h4 class="text-sm font-semibold text-white group-hover:text-cyan-300 transition leading-snug mb-2">
              ${sub.name}
            </h4>

            <div class="text-[11px] text-slate-300 bg-slate-950/50 border border-slate-800/80 rounded-lg px-2.5 py-1.5 mb-2.5 leading-snug">
              <span class="font-mono font-bold uppercase tracking-wider text-cyan-400">PRELACIÓN:</span>
              <span class="text-slate-200">${prereqText}</span>
            </div>

            ${sub.isRequirement ? `
              <p class="text-xs text-amber-200/80 bg-amber-500/10 border border-amber-500/20 rounded-lg px-2.5 py-1.5 leading-relaxed">
                ${sub.reqDetails}
              </p>
            ` : `
              <div class="flex items-center justify-between pt-2 border-t border-slate-700/50 text-[11px]">
                <div class="flex items-center gap-2 font-mono text-slate-400">
                  <span title="Horas Teóricas">HT:<strong class="text-slate-200">${sub.theory}</strong></span>
                  <span title="Horas Prácticas">HP:<strong class="text-slate-200">${sub.practice}</strong></span>
                  <span title="Horas Laboratorio">HL:<strong class="text-slate-200">${sub.lab}</strong></span>
                  <span title="Total Horas">TH:<strong class="text-indigo-300">${sub.totalHours}</strong></span>
                </div>
                <span class="font-mono font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/20">
                  ${sub.uc} U.C.
                </span>
              </div>
            `}
          </div>
        `;
      }).join("");

      semCard.innerHTML = `
        <div>
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 font-mono font-bold text-xs flex items-center justify-center">
                ${sem.semester}°
              </span>
              <h3 class="font-bold text-base text-white">${sem.name}</h3>
            </div>
            <div class="text-right">
              <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-cyan-300">
                ${semTotalUC > 0 ? `${semApprovedUC}/${semTotalUC} U.C.` : "Requisito"}
              </span>
            </div>
          </div>
          <div class="space-y-3">
            ${subjectsHTML}
          </div>
        </div>
      `;

      semCard.querySelectorAll("[data-toggle-code]").forEach(btn => {
        btn.addEventListener("click", (event) => {
          toggleApprove(btn.dataset.toggleCode, event);
        });
      });

      semCard.querySelectorAll(".glass-card").forEach(card => {
        card.addEventListener("click", () => {
          const sub = sem.subjects.find(s => s.code === card.dataset.code);
          if (sub) openSubjectModal(sub, sem.name);
        });
      });

      curriculumGrid.appendChild(semCard);
    });

    if (visibleSemesters === 0) {
      curriculumGrid.classList.add("hidden");
      emptyState.classList.remove("hidden");
    } else {
      curriculumGrid.classList.remove("hidden");
      emptyState.classList.add("hidden");
    }
  }

  // Event Listeners
  document.getElementById("btn-export-xlsx").addEventListener("click", exportToXLSX);
  document.getElementById("btn-import-xlsx").addEventListener("click", () => xlsxFileInput.click());
  xlsxFileInput.addEventListener("change", handleImportXLSX);

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
    renderCurriculum();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderCurriculum();
  });

  typeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      typeButtons.forEach(b => {
        b.classList.remove("active", "bg-cyan-500", "text-slate-950");
        b.classList.add("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");
      });
      btn.classList.add("active", "bg-cyan-500", "text-slate-950");
      btn.classList.remove("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");
      state.selectedType = btn.dataset.type;
      renderCurriculum();
    });
  });

  document.getElementById("btn-clear-all-filters").addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    state.selectedSemester = "ALL";
    state.selectedType = "ALL";

    document.querySelectorAll(".sem-btn").forEach(b => {
      b.classList.remove("active", "bg-indigo-500", "text-white");
      b.classList.add("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");
    });
    const firstSemBtn = document.querySelector('.sem-btn[data-sem="ALL"]');
    firstSemBtn.classList.add("active", "bg-indigo-500", "text-white");
    firstSemBtn.classList.remove("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");

    typeButtons.forEach(b => {
      b.classList.remove("active", "bg-cyan-500", "text-slate-950");
      b.classList.add("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");
    });
    const firstTypeBtn = document.querySelector('.type-btn[data-type="ALL"]');
    firstTypeBtn.classList.add("active", "bg-cyan-500", "text-slate-950");
    firstTypeBtn.classList.remove("bg-slate-900/90", "text-slate-300", "border", "border-slate-700/70");

    renderCurriculum();
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    state.approvedCodes.clear();
    updateStats();
    renderCurriculum();
    showToast("Progreso reiniciado", "Todas las asignaturas han vuelto a estado pendiente.", "info");
  });

  document.getElementById("close-modal").addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });

  // Inicialización
  hydrateCareerMetadata();
  initSemesterButtons();
  updateStats();
  renderCurriculum();
})();