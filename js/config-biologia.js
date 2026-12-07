// js/config-biologia.js
window.CAREER_CONFIG = {
  id: "facyt_uc_biologia_2_2014",
  storageKey: "facyt_uc_biologia_approved_v1",
  excel: {
    signature: "FACYT-UC-BIOLOGIA-10837-V1",
    sheetName: "Registro_Pensum_Biologia",
    filePrefix: "Pensum_Biologia_FACYT_UC",
    pdfPath: "./pensums/Biologia_Pensum.pdf"
  },
  institution: {
    symbol: "🧬",
    university: "Universidad de Carabobo",
    faculty: "Facultad Experimental de Ciencias y Tecnología (FACYT)",
    department: "Departamento de Biología",
    degreeName: "Licenciatura en",
    careerTitle: "Biología",
    description: "Estructura curricular oficial del plan de estudios organizado por semestres, unidades crédito, carga horaria presencial y naturaleza de asignaturas.",
    cnuCode: "10837",
    cohort: "2-2014",
    approval: "N° 1.634 (04/08/2011)",
    footerNote: "Pensum Vigente Cohorte 2-2014 | Código C.N.U. 10837 | Resolución C.U. N° 1.634 del 04/08/2011"
  },
  curriculumData: [
    {
      semester: 1,
      name: "Primer Semestre",
      subjects: [
        { code: "BAO101", name: "Biología General", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO101", name: "Cálculo I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO102", name: "Desarrollo de Habilidades Directivas", theory: 1, practice: 3, lab: 0, totalHours: 4, uc: 4, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "TAO103", name: "Química I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO104", name: "Física I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" }
      ]
    },
    {
      semester: 2,
      name: "Segundo Semestre",
      subjects: [
        { code: "BAO201", name: "Laboratorio Básico de Biología", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "BAO101" },
        { code: "BAO202", name: "Química Orgánica para Biólogos", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO103" },
        { code: "BAO203", name: "Laboratorio de Química", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "TAO103" },
        { code: "BAO204", name: "Física para Biólogos", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO104" },
        { code: "TAO201", name: "Cálculo II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "TRO201", name: "Deporte", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Asuntos Estudiantiles.", prereq: "Aprobar el 1er. Semestre" }
      ]
    },
    {
      semester: 3,
      name: "Tercer Semestre",
      subjects: [
        { code: "TAO204", name: "Sistemas y Algoritmos", theory: 2, practice: 0, lab: 3, totalHours: 5, uc: 5, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "BAO301", name: "Biología de Microorganismos", theory: 3, practice: 0, lab: 2, totalHours: 5, uc: 5, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO101" },
        { code: "BAO302", name: "Bioquímica", theory: 3, practice: 0, lab: 3, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO202 y BAO203" },
        { code: "BAO303", name: "Biofisicoquímica", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO103" },
        { code: "BRO301", name: "Taller de Biomatemáticas", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. 4 H/T durante 16 semanas.", prereq: "TAO101" },
        { code: "BRO302", name: "Taller de Redacción Científica", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 1 semana. 40h (20 teóricas y 20 prácticas).", prereq: "No tiene" }
      ]
    },
    {
      semester: 4,
      name: "Cuarto Semestre",
      subjects: [
        { code: "BAO401", name: "Biología Celular", theory: 3, practice: 0, lab: 3, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO301" },
        { code: "BAO402", name: "Genética", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO302" },
        { code: "BAO403", name: "Bioestadística I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO205", name: "Inglés Instrumental", theory: 1, practice: 5, lab: 0, totalHours: 6, uc: 6, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "TRO301", name: "Apreciación Cultural", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Extensión (Coor. de Cultura).", prereq: "No tiene" }
      ]
    },
    {
      semester: 5,
      name: "Quinto Semestre",
      subjects: [
        { code: "BAO501", name: "Biología Vegetal", theory: 3, practice: 0, lab: 3, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "BAO502", name: "Biología Animal", theory: 2, practice: 0, lab: 4, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "BAO503", name: "Bioestadística II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "BAO403" },
        { code: "BAO504", name: "Ecología General I", theory: 3, practice: 3, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO403" },
        { code: "BRO501", name: "Taller de Man. de Datos y Herram. de Soft.", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 1 semana. 40h (10 teóricas y 20 prácticas).", prereq: "No tiene" }
      ]
    },
    {
      semester: 6,
      name: "Sexto Semestre",
      subjects: [
        { code: "BAO601", name: "Fisiología Vegetal", theory: 2, practice: 0, lab: 4, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO501" },
        { code: "BAO602", name: "Fisiología Animal", theory: 2, practice: 0, lab: 4, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO502" },
        { code: "BAO603", name: "Ecología General II", theory: 3, practice: 3, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO504" },
        { code: "TAO601", name: "Ciencia, Tecnología y Sociedad", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Afín", isRequirement: false, prereq: "Haber aprobado hasta el 5to. Semestre" }
      ]
    },
    {
      semester: 7,
      name: "Séptimo Semestre",
      subjects: [
        { code: "BAO701", name: "Biotecnología", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "BAO601 y BAO602" },
        { code: "BAO702", name: "Evolución", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "BAO603" },
        { code: "TRO701", name: "Servicio Comunitario", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 120 horas mínimo. Adscrito: Dir. de Extensión – Dpto. de Biología.", prereq: "TAO601" }
      ]
    },
    {
      semester: 8,
      name: "Octavo Semestre",
      subjects: [
        { code: "BAO801", name: "Laboratorio de Biotecnología", theory: 0, practice: 0, lab: 6, totalHours: 6, uc: 6, classification: "P", type: "Propia", isRequirement: false, prereq: "BAO701" },
        { code: "BAO802", name: "Filosofía de la Ciencia", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "BAO803", name: "Laboratorio Avanzado", theory: 0, practice: 0, lab: 6, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" },
        { code: "BAE801", name: "Electiva I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "Aprobar hasta el 6to. Semestre" }
      ]
    },
    {
      semester: 9,
      name: "Noveno Semestre",
      subjects: [
        { code: "BAE901", name: "Electiva II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "Según las normas para la administración de las asignaturas electivas" },
        { code: "BAE902", name: "Electiva III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "Según las normas para la administración de las asignaturas electivas" },
        { code: "BRO902", name: "Pasantía", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 360 horas mín (12 o 24 semanas). Adscrito: Dir. de Extensión - Dpto. de Biología", prereq: "Aprobar hasta el 6to. Semestre" },
        { code: "BRO901", name: "Proyecto de Trab. Especial de Grado", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Prela a TEG.", prereq: "Haber aprobado hasta el 7mo. Semestre" }
      ]
    },
    {
      semester: 10,
      name: "Décimo Semestre",
      subjects: [
        { code: "BAE101", name: "Electiva IV", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "Según las normas para la administración de las asignaturas electivas" },
        { code: "BRO101", name: "Trabajo Especial de Grado (TEG)", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio.", prereq: "BRO901" }
      ]
    }
  ]
};
