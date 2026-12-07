// js/config-matematica.js
window.CAREER_CONFIG = {
  id: "facyt_uc_matematica_2_2014",
  storageKey: "facyt_uc_matematica_approved_v1",
  excel: {
    signature: "FACYT-UC-MATEMATICA-10243-V1",
    sheetName: "Registro_Pensum_UC",
    filePrefix: "Pensum_Matematica_FACYT_UC",
    pdfPath: "./pensums/Matematica_Pensum.pdf"
  },
  institution: {symbol: "∑",
    university: "Universidad de Carabobo",
    faculty: "Facultad Experimental de Ciencias y Tecnología (FACYT)",
    department: "Departamento de Matemática",
    degreeName: "Licenciatura en",
    careerTitle: "Matemática",
    description: "Estructura curricular oficial del plan de estudios organizado por semestres, unidades crédito, carga horaria presencial y naturaleza de asignaturas.",
    cnuCode: "10243",
    cohort: "2-2014",
    approval: "N° 1.634 (04/08/2011)",
    footerNote: "Pensum Vigente Cohorte 2-2014 | Código C.N.U. 10243 | Resolución C.U. N° 1.634 del 04/08/2011"
  },
  curriculumData: [
    {
      semester: 1,
      name: "Primer Semestre",
      subjects: [
        { code: "MAO101", name: "Elementos de la Matemática", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO101", name: "Cálculo I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO102", name: "Des. de Habilidades Directivas", theory: 3, practice: 1, lab: 0, totalHours: 4, uc: 4, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO104", name: "Física I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "No tiene" }
      ]
    },
    {
      semester: 2,
      name: "Segundo Semestre",
      subjects: [
        { code: "MAO201", name: "Álgebra I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO101" },
        { code: "MAO203", name: "Geometría I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO201", name: "Cálculo II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "TAO101" },
        { code: "TAO203", name: "Física II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "TAO104" },
        { code: "TRO201", name: "Deporte", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito Dir. de Asuntos Estudiantiles.", prereq: "No tiene" }
      ]
    },
    {
      semester: 3,
      name: "Tercer Semestre",
      subjects: [
        { code: "TAO205", name: "Inglés Instrumental", theory: 5, practice: 1, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "MAO301", name: "Álgebra II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO201" },
        { code: "TAO301", name: "Cálculo III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "TAO201" },
        { code: "MAO303", name: "Geometría II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO201 y MAO203" },
        { code: "TRO301", name: "Apreciación Cultural", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Extensión (Coor. de Cultura).", prereq: "Aprobar el 1er Semestre" }
      ]
    },
    {
      semester: 4,
      name: "Cuarto Semestre",
      subjects: [
        { code: "MAO401", name: "Ecuaciones Diferenciales", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "TAO201 y MAO301" },
        { code: "MAO402", name: "Teoría de Probabilidades", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "TAO301" },
        { code: "TAO206", name: "Fundamentos de Algoritmos", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Familiar", isRequirement: false, prereq: "Se debe inscribir con Fundamentos de Programación" },
        { code: "TAO207", name: "Fundamentos de Programación", theory: 0, practice: 0, lab: 3, totalHours: 3, uc: 3, classification: "P", type: "Familiar", isRequirement: false, prereq: "Se debe inscribir con Fundamentos de Algoritmos" }
      ]
    },
    {
      semester: 5,
      name: "Quinto Semestre",
      subjects: [
        { code: "MAO501", name: "Análisis I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "TAO301" },
        { code: "MAO502", name: "Estadística I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO402" },
        { code: "MAO503", name: "Investigación de Operaciones I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO402" },
        { code: "MAO504", name: "Métodos Numéricos I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "TAO206 y TAO207" }
      ]
    },
    {
      semester: 6,
      name: "Sexto Semestre",
      subjects: [
        { code: "MAO601", name: "Análisis II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO501" },
        { code: "MAO602", name: "Estadística II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO502" },
        { code: "MAO603", name: "Investigación de Operaciones II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO503" },
        { code: "MAO604", name: "Métodos Numéricos II", theory: 2, practice: 2, lab: 0, totalHours: 4, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO504" }
      ]
    },
    {
      semester: 7,
      name: "Séptimo Semestre",
      subjects: [
        { code: "MAO701", name: "Topología", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO501" },
        { code: "MAO702", name: "Estadística III", theory: 2, practice: 2, lab: 0, totalHours: 4, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO602" },
        { code: "MAO703", name: "Investigación de Operaciones III", theory: 2, practice: 0, lab: 0, totalHours: 2, uc: 2, classification: "T", type: "Propia", isRequirement: false, prereq: "MAO603" },
        { code: "MAO704", name: "Métodos Numéricos III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO604" }
      ]
    },
    {
      semester: 8,
      name: "Octavo Semestre",
      subjects: [
        { code: "TAO601", name: "Ciencia, Tecnología y Sociedad", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "MAO801", name: "Análisis III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO701" },
        { code: "MAO802", name: "Geometría Diferencial", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO701" },
        { code: "MAO803", name: "Investigación de Operaciones IV", theory: 2, practice: 2, lab: 0, totalHours: 4, uc: 4, classification: "T/P", type: "Propia", isRequirement: false, prereq: "MAO703" }
      ]
    },
    {
      semester: 9,
      name: "Noveno Semestre",
      subjects: [
        { code: "ELECT-I", name: "Electiva I", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Afín", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" },
        { code: "ELECT-II", name: "Electiva II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Afín", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" },
        { code: "TRO701", name: "Servicio Comunitario", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 120 horas mínimo. Adscrito: Dir. de Extensión - Dpto. de Matemática.", prereq: "TAO601" },
        { code: "MRO901", name: "Proyecto de TEG", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Prela a TEG.", prereq: "Haber aprobado hasta el 7mo. Semestre" },
        { code: "TRO901", name: "Pasantía", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 360 horas mín (12 o 24 semanas). Adscrito: Dir. de Extensión - Dpto. de Matemática.", prereq: "Haber aprobado hasta el 6to. Semestre" }
      ]
    },
    {
      semester: 10,
      name: "Décimo Semestre",
      subjects: [
        { code: "MRO101", name: "Trabajo Especial de Grado (TEG)", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio.", prereq: "MRO901" }
      ]
    }
  ]
};