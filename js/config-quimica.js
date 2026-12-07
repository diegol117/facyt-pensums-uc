// js/config-quimica.js
window.CAREER_CONFIG = {
  id: "facyt_uc_quimica_2_2014",
  storageKey: "facyt_uc_quimica_approved_v1",
  excel: {
    signature: "FACYT-UC-QUIMICA-10241-V1",
    sheetName: "Registro_Pensum_Quimica",
    filePrefix: "Pensum_Quimica_FACYT_UC",
    pdfPath: "./pensums/Quimica_Pensum.pdf"
  },
  institution: {
    symbol: "⚗️",
    university: "Universidad de Carabobo",
    faculty: "Facultad Experimental de Ciencias y Tecnología (FACYT)",
    department: "Departamento de Química",
    degreeName: "Licenciatura en",
    careerTitle: "Química",
    description: "Estructura curricular oficial del plan de estudios organizado por semestres, unidades crédito, carga horaria presencial y naturaleza de asignaturas.",
    cnuCode: "10241",
    cohort: "2-2014",
    approval: "N° 1.634 (04/08/2011)",
    footerNote: "Pensum Vigente Cohorte 2-2014 | Código C.N.U. 10241 | Resolución C.U. N° 1.634 del 04/08/2011"
  },
  curriculumData: [
    {
      semester: 1,
      name: "Primer Semestre",
      subjects: [
        { code: "TAO101", name: "Cálculo I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO102", name: "Desarrollo de Habilidades Directivas", theory: 1, practice: 3, lab: 0, totalHours: 4, uc: 4, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "TAO103", name: "Química I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO104", name: "Física I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" }
      ]
    },
    {
      semester: 2,
      name: "Segundo Semestre",
      subjects: [
        { code: "TAO201", name: "Cálculo II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "TAO202", name: "Química II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO103" },
        { code: "TAO203", name: "Física II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO104" },
        { code: "QAO201", name: "Estadística", theory: 2, practice: 2, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "TRO201", name: "Deporte", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Unidad de Formación Socio-Humanística.", prereq: "Aprobar 1er. Semestre" }
      ]
    },
    {
      semester: 3,
      name: "Tercer Semestre",
      subjects: [
        { code: "TAO204", name: "Sistemas y Algoritmos", theory: 2, practice: 0, lab: 3, totalHours: 5, uc: 5, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "TAO301", name: "Cálculo III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO201" },
        { code: "QAO301", name: "Química Analítica", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO201 y TAO202" },
        { code: "QAO302", name: "Ondas y Óptica", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO201 y TAO203" },
        { code: "QAO303", name: "Lab. de Química", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "TAO202" }
      ]
    },
    {
      semester: 4,
      name: "Cuarto Semestre",
      subjects: [
        { code: "TAO205", name: "Inglés Instrumental", theory: 1, practice: 5, lab: 0, totalHours: 6, uc: 6, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "TAO401", name: "Cálculo IV", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO301" },
        { code: "QAO401", name: "Lab. de Química Analítica", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO301 y QAO303" },
        { code: "QAO402", name: "Lab. de Ondas y Óptica", theory: 0, practice: 0, lab: 3, totalHours: 3, uc: 3, classification: "P", type: "Familiar", isRequirement: false, prereq: "QAO302" },
        { code: "QAO403", name: "Química Inorgánica I", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO202" },
        { code: "TRO301", name: "Apreciación Cultural", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito Obligatorio de Formación Integral (20 horas). Adscrito: Unidad de Formación Socio-Humanística.", prereq: "No tiene" }
      ]
    },
    {
      semester: 5,
      name: "Quinto Semestre",
      subjects: [
        { code: "QAO501", name: "Química Orgánica I", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO403" },
        { code: "QAO502", name: "Química Analítica Instrumental", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO301" },
        { code: "QAO503", name: "Química Inorgánica II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO403 (se inscribe en paralelo con QAO501)" },
        { code: "QAO504", name: "Fisicoquímica I", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO401" },
        { code: "QAO505", name: "Principios de Tecnología Química", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO301 (se inscribe en paralelo con QAO504)" }
      ]
    },
    {
      semester: 6,
      name: "Sexto Semestre",
      subjects: [
        { code: "QAO601", name: "Química Orgánica II", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO501" },
        { code: "QAO602", name: "Lab. de Análisis Instrumental", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO401 y QAO502" },
        { code: "QAO603", name: "Lab. Química Orgánica I", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO501" },
        { code: "QAO604", name: "Fisicoquímica II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO504" },
        { code: "QAO605", name: "Tecnología Química I", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO505 y QAO504" },
]
    },
    {
      semester: 7,
      name: "Séptimo Semestre",
      subjects: [
        { code: "TAO601", name: "Ciencia, Tecnología y Sociedad", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Afín", isRequirement: false, prereq: "Haber aprobado hasta el 5to. semestre" },
        { code: "QAO701", name: "Lab. de Química Inorgánica", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO503 y QAO602" },
        { code: "QAO702", name: "Lab. de Química Orgánica II", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO603 y QAO601" },
        { code: "QAO703", name: "Tecnología Química II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO605 y QAO604" },
        { code: "QAO704", name: "Fisicoquímica III", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO604" }
      ]
    },
    {
      semester: 8,
      name: "Octavo Semestre",
      subjects: [
        { code: "QAO801", name: "Bioquímica", theory: 2, practice: 0, lab: 0, totalHours: 2, uc: 2, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO601" },
        { code: "QAO802", name: "Análisis y Diseño de Reactores", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO703 y QAO704" },
        { code: "QAO803", name: "Lab. de Tecnología Química", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO703" },
        { code: "QAO804", name: "Lab. de Fisicoquímica", theory: 0, practice: 0, lab: 5, totalHours: 5, uc: 5, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO704 y QAO602" },
        { code: "QAE801", name: "Electiva I", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. semestre" },
        { code: "QAE802", name: "Electiva II", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. semestre" }
      ]
    },
    {
      semester: 9,
      name: "Noveno Semestre",
      subjects: [
        { code: "QAO901", name: "Lab. Bioquímica", theory: 0, practice: 0, lab: 2, totalHours: 2, uc: 2, classification: "P", type: "Propia", isRequirement: false, prereq: "QAO801" },
        { code: "QAO902", name: "Química Industrial", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "QAO703" },
        { code: "QAE901", name: "Electiva III", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. semestre" },
        { code: "QRO903", name: "Proyecto de TEG", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Prela a TEG.", prereq: "Haber aprobado hasta el 7mo. semestre" },
        { code: "TRO901", name: "Pasantía", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 360 horas mín (12 o 24 semanas). Adscrito: Dir. de Extensión - Dpto. de Química.", prereq: "Haber aprobado hasta el 6to. semestre" },
        { code: "TRO701", name: "Servicio Comunitario", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 120 horas mínimo. Adscrito: Dir. de Extensión - Dpto. de Química.", prereq: "TAO601" }
      ]
    },
    {
      semester: 10,
      name: "Décimo Semestre",
      subjects: [
        { code: "QRO101", name: "Trabajo Especial de Grado (TEG)", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio.", prereq: "QRO903" }
      ]
    }
  ]
};