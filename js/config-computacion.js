// js/config-computacion.js
window.CAREER_CONFIG = {
  id: "facyt_uc_computacion_2_2014",
  storageKey: "facyt_uc_computacion_approved_v1",
  excel: {
    signature: "FACYT-UC-COMPUTACION-10244-V1",
    sheetName: "Registro_Pensum_Computacion",
    filePrefix: "Pensum_Computacion_FACYT_UC",
    pdfPath: "./pensums/Computacion_Pensum.pdf"
  },
  institution: {
    symbol: "💻",
    university: "Universidad de Carabobo",
    faculty: "Facultad Experimental de Ciencias y Tecnología (FACYT)",
    department: "Departamento de Computación",
    degreeName: "Licenciatura en",
    careerTitle: "Computación",
    description: "Estructura curricular oficial del plan de estudios organizado por semestres, unidades crédito, carga horaria presencial y naturaleza de asignaturas.",
    cnuCode: "10244",
    cohort: "2-2014",
    approval: "N° 1.634 (04/08/2011)",
    footerNote: "Pensum Vigente Cohorte 2-2014 | Código C.N.U. 10244 | Resolución C.U. N° 1.634 del 04/08/2011"
  },
  curriculumData: [
    {
      semester: 1,
      name: "Primer Semestre",
      subjects: [
        { code: "CAO101", name: "Elemento Discreto I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "No tiene" },
        { code: "TAO101", name: "Cálculo I", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "No tiene" },
        { code: "TAO102", name: "Desarrollo de Habilidades Directivas", theory: 1, practice: 3, lab: 0, totalHours: 4, uc: 4, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" }
      ]
    },
    {
      semester: 2,
      name: "Segundo Semestre",
      subjects: [
        { code: "CAO201", name: "Elemento Discreto II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO101" },
        { code: "TAO206", name: "Fundamentos de Algoritmos", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO101" },
        { code: "TAO207", name: "Fundamentos de Programación", theory: 0, practice: 0, lab: 3, totalHours: 3, uc: 3, classification: "P", type: "Propia", isRequirement: false, prereq: "CAO101" },
        { code: "TAO201", name: "Cálculo II", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO101" },
        { code: "TRO201", name: "Deporte", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Asuntos Estudiantiles.", prereq: "Aprobar el 1er Semestre" }
      ]
    },
    {
      semester: 3,
      name: "Tercer Semestre",
      subjects: [
        { code: "TAO205", name: "Inglés Instrumental", theory: 1, practice: 5, lab: 0, totalHours: 6, uc: 6, classification: "P", type: "Afín", isRequirement: false, prereq: "No tiene" },
        { code: "CAO301", name: "Diseño Digital y Organización del Computador", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO201" },
        { code: "CAO302", name: "Algoritmos I", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO206 y TAO207" },
        { code: "CAO303", name: "Programación I", theory: 0, practice: 0, lab: 3, totalHours: 3, uc: 3, classification: "P", type: "Propia", isRequirement: false, prereq: "TAO206 y TAO207" },
        { code: "TAO301", name: "Cálculo III", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO201" },
        { code: "TRO301", name: "Apreciación Cultural", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Req. Obligatorio de Formación Integral (20 horas). Adscrito: Dir. de Extensión (Coor. de Cultura).", prereq: "Aprobar el 1er Semestre" }
      ]
    },
    {
      semester: 4,
      name: "Cuarto Semestre",
      subjects: [
        { code: "CAO401", name: "Arquitectura del Computador", theory: 4, practice: 0, lab: 3, totalHours: 7, uc: 7, classification: "T/P", type: "Propia", isRequirement: false, prereq: "CAO301" },
        { code: "CAO402", name: "Algoritmos II", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO302" },
        { code: "CAO403", name: "Programación II", theory: 0, practice: 0, lab: 3, totalHours: 3, uc: 3, classification: "P", type: "Propia", isRequirement: false, prereq: "CAO302 y CAO303" },
        { code: "CAO404", name: "Metodología de la Investigación", theory: 2, practice: 0, lab: 0, totalHours: 2, uc: 2, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 3er. Semestre" },
        { code: "TAO401", name: "Cálculo IV", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO301" }
      ]
    },
    {
      semester: 5,
      name: "Quinto Semestre",
      subjects: [
        { code: "CAO501", name: "Cálculo Computacional", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "TAO401 y CAO402" },
        { code: "CAO502", name: "Base de Datos", theory: 4, practice: 0, lab: 3, totalHours: 7, uc: 7, classification: "T/P", type: "Propia", isRequirement: false, prereq: "CAO402 y CAO403" },
        { code: "CAO503", name: "Sistemas Operativos", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO403 y CAO401" }
      ]
    },
    {
      semester: 6,
      name: "Sexto Semestre",
      subjects: [
        { code: "CAO601", name: "Probabilidad", theory: 2, practice: 2, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Familiar", isRequirement: false, prereq: "TAO401" },
        { code: "CAO602", name: "Ingeniería del Software", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO502" },
        { code: "CAO603", name: "Redes de Computadoras I", theory: 4, practice: 0, lab: 3, totalHours: 7, uc: 7, classification: "T/P", type: "Propia", isRequirement: false, prereq: "CAO503" },
        { code: "CAO604", name: "Lenguajes de Programación", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO503" }
      ]
    },
    {
      semester: 7,
      name: "Séptimo Semestre",
      subjects: [
        { code: "CAO701", name: "Estadística Inferencial", theory: 2, practice: 2, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Familiar", isRequirement: false, prereq: "CAO601" },
        { code: "CAO702", name: "Sistemas de Información", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO602" },
        { code: "CAO703", name: "Redes de Computadoras II", theory: 4, practice: 0, lab: 3, totalHours: 7, uc: 7, classification: "T/P", type: "Propia", isRequirement: false, prereq: "CAO603" },
        { code: "TAO601", name: "Ciencia, Tecnología y Sociedad", theory: 4, practice: 0, lab: 0, totalHours: 4, uc: 4, classification: "T", type: "Afín", isRequirement: false, prereq: "Haber aprobado hasta el 5to. Semestre" },
        { code: "CAE701", name: "Electiva I", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" }
      ]
    },
    {
      semester: 8,
      name: "Octavo Semestre",
      subjects: [
        { code: "CAO801", name: "Fundamentos para la Optimización Computacional", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO701" },
        { code: "CAO802", name: "Desarrollo de Aplicaciones Web", theory: 4, practice: 2, lab: 0, totalHours: 6, uc: 6, classification: "T", type: "Propia", isRequirement: false, prereq: "CAO702" },
        { code: "CAE801", name: "Electiva II", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" },
        { code: "CAE802", name: "Electiva III", theory: 3, practice: 0, lab: 0, totalHours: 3, uc: 3, classification: "T", type: "Propia", isRequirement: false, prereq: "Haber aprobado hasta el 6to. Semestre" },
        { code: "TRO701", name: "Servicio Comunitario", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 120 horas mínimo. Adscrito: Dir. de Extensión – Dpto. de Computación.", prereq: "TAO601" }
      ]
    },
    {
      semester: 9,
      name: "Noveno Semestre",
      subjects: [
        { code: "CRO901", name: "Proyecto de Trabajo Especial de Grado", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Prela a TEG.", prereq: "Haber aprobado hasta el 7mo. Semestre" },
        { code: "TRO901", name: "Pasantía", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio. Duración: 360 horas mín (12 o 24 semanas). Adscrito: Dir. de Extensión - Dpto. de Computación.", prereq: "Haber aprobado hasta el 6to. Semestre" }
      ]
    },
    {
      semester: 10,
      name: "Décimo Semestre",
      subjects: [
        { code: "CRO101", name: "Trabajo Especial de Grado (TEG)", theory: 0, practice: 0, lab: 0, totalHours: 0, uc: 0, classification: "Req.", type: "Requisito", isRequirement: true, reqDetails: "Requisito obligatorio.", prereq: "CRO901" }
      ]
    }
  ]
};