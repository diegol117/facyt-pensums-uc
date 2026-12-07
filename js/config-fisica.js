// js/config-fisica.js
window.CAREER_CONFIG = {
  id: "facyt_uc_fisica_2_2014",
  storageKey: "facyt_uc_fisica_approved_v1",
  excel: {
    signature: "FACYT-UC-FISICA-10242-V1",
    sheetName: "Registro_Pensum_Fisica",
    filePrefix: "Pensum_Fisica_FACYT_UC",
    pdfPath: "./pensums/Fisica_Pensum.pdf"
  },
  institution: {
    symbol: "ℏ",
    university: "Universidad de Carabobo",
    faculty: "Facultad Experimental de Ciencias y Tecnología (FACYT)",
    department: "Departamento de Física",
    degreeName: "Licenciatura en",
    careerTitle: "Física",
    description: "Estructura curricular oficial del plan de estudios organizado por semestres, unidades crédito, carga horaria presencial y naturaleza de asignaturas.",
    cnuCode: "10242",
    cohort: "2-2014",
    approval: "N° 1.634 (04/08/2011)",
    footerNote: "Pensum Vigente Cohorte 2-2014 | Código C.N.U. 10242 | Resolución C.U. N° 1.634 del 04/08/2011"
  },
  curriculumData: [
    {
      semester: 1,
      name: "Primer Semestre",
      subjects: [
        { code: "TAO101", name: "Cálculo I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO102", name: "Desarrollo de Habilidades Directivas", theory: 1, practice: 3, lab: 0, totalHours: 4, uc: 4, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "TAO103", name: "Química I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO104", name: "Física I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" }
      ]
    },
    {
      semester: 2,
      name: "Segundo Semestre",
      subjects: [
        { code: "TAO201", name: "Cálculo II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "TAO203", name: "Física II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO104 y TAO101" },
        { code: "TAO204", name: "Sistemas y Algoritmos", theory: 2, practice: 0, lab: 3, totalHours: 5, uc: 5, classification: "T/P", type: "Afín", isRequirement: false, prereq: "TAO101" },
        { code: "TAO205", name: "Inglés Instrumental", theory: 1, practice: 5, lab: 0, totalHours: 6, uc: 6, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "TRO201", name: "Deporte", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Asuntos Estudiantiles.", prereq: "Aprobar el 1er Semestre" }
      ]
    },
    {
      semester: 3,
      name: "Tercer Semestre",
      subjects: [
        { code: "FAO301", name: "Mecánica", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO201 y TAO203" },
        { code: "FAO302", name: "Física Computacional I", theory: 2, practice: 0, lab: 2, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "TAO203 y TAO204" },
        { code: "FAO303", name: "Laboratorio de Física I", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "TAO203" },
        { code: "TAO301", name: "Cálculo III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO201" },
        { code: "TRO301", name: "Apreciación Cultural", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Extensión (Coor. de Cultura).", prereq: "Aprobar el 1er Semestre" }
      ]
    },
    {
      semester: 4,
      name: "Cuarto Semestre",
      subjects: [
        { code: "FAO401", name: "Electricidad y Magnetismo", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO301 y TAO203" },
        { code: "FAO402", name: "Ondas y Óptica", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO201 y TAO203" },
        { code: "FAO403", name: "Laboratorio de Física II", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "FAO303" },
        { code: "TAO401", name: "Cálculo IV", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO301" }
      ]
    },
    {
      semester: 5,
      name: "Quinto Semestre",
      subjects: [
        { code: "FAO501", name: "Física Cuántica I", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO402 y TAO401" },
        { code: "FAO502", name: "Métodos Matemáticos de la Física I", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO401" },
        { code: "FAO503", name: "Laboratorio de Ondas y Óptica", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "FAO402 y FAO403" },
        { code: "FAO504", name: "Electrónica", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO403" }
      ]
    },
    {
      semester: 6,
      name: "Sexto Semestre",
      subjects: [
        { code: "FAO601", name: "Física Cuántica II", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO501" },
        { code: "FAO602", name: "Métodos Matemáticos de la Física II", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO502" },
        { code: "FAO603", name: "Termodinámica y Física Estadística", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO501" },
        { code: "FAO604", name: "Laboratorio de Electrónica", theory: 0, practice: 0, lab: 4, totalHours: 4, uc: 4, classification: "P", type: "Propia", isRequirement: false, prereq: "FAO504" }
      ]
    },
    {
      semester: 7,
      name: "Séptimo Semestre",
      subjects: [
        { code: "FAO701", name: "Mecánica Clásica", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO602" },
        { code: "FAO702", name: "Física del Estado Sólido", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO601" },
        { code: "FAO703", name: "Historia y Filosofía de la Cs.", theory: 2, practice: 0, lab: 0, totalHours: 2, uc: 2, classification: "T", type: "Afín", isRequirement: false, prereq: "FAO602" },
        { code: "FAO704", name: "Física Computacional II", theory: 2, practice: 0, lab: 2, totalHours: 4, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "FAO602" },
        { code: "TAO601", name: "Ciencia, Tecnología y Sociedad", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Afín", isRequirement: false, prereq: "Haber aprobado hasta el 5to. Semestre" }
      ]
    },
    {
      semester: 8,
      name: "Octavo Semestre",
      subjects: [
        { code: "FAO801", name: "Teoría Electromagnética", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO602" },
        { code: "FAO802", name: "Dinámica de fluidos", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO602" },
        { code: "FAO803", name: "Laboratorio Avanzado de Física", theory: 0, practice: 0, lab: 6, totalHours: 6, uc: 6, classification: "P", type: "Propia", isRequirement: false, prereq: "FAO604 y FAO702" },
        { code: "FAE801", name: "Electiva I", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" }
      ]
    },
    {
      semester: 9,
      name: "Noveno Semestre",
      subjects: [
        { code: "FAO901", name: "Mecánica Cuántica", theory: 6, practice: 0, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "FAO701" },
        { code: "FAO902", name: "Seminario de Investigación", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "FAE901", name: "Electiva II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "FAE801" },
        { code: "TRO701", name: "Servicio Comunitario", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 120 horas mínimo. Adscrito: Dir. de Extensión – Dpto. de Física.", prereq: "TAO601" },
        { code: "FRO901", name: "Proyecto de TEG", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Prela a TEG.", prereq: "Haber aprobado hasta el 7mo. Semestre" }
      ]
    },
    {
      semester: 10,
      name: "Décimo Semestre",
      subjects: [
        { code: "TRO901", name: "Pasantía", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 360 horas mín (12 o 24 semanas). Adscrito: Dir. de Extensión - Dpto. de Física.", prereq: "Haber aprobado hasta el 7mo. Semestre" },
        { code: "FRO101", name: "Trabajo Especial de Grado (TEG)", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito Obligatorio.", prereq: "FAO902 y FRO901" }
      ]
    }
  ]
};