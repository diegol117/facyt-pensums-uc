# Pensums y Prelaciones — FACYT UC

Plataforma web interactiva para consultar los pensums y prelaciones y simular el avance curricular de las licenciaturas de la **Facultad Experimental de Ciencias y Tecnología (FACYT)** de la **Universidad de Carabobo**.

🌐 **Sitio en vivo:** [https://diegol117.github.io/facyt-pensums-uc/](https://diegol117.github.io/facyt-pensums-uc/)

---

## Carreras disponibles

* **Matemática** (*Licenciatura en Matemática*)
* **Física** (*Licenciatura en Física*)
* **Química** (*Licenciatura en Química*)
* **Biología** (*Licenciatura en Biología*)
* **Computación** (*Licenciatura en Computación*)

---

## Características principales

* **Consulta de pensums y prelaciones:** visualización de requisitos previos y asignaturas de cada carrera con detalle de unidades crédito, carga horaria y clasificación.
* **Cálculo en tiempo real:** seguimiento automático de unidades crédito (`U.C.`), asignaturas aprobadas, carga horaria (`HT`, `HP`, `HL`) y porcentaje de avance.
* **Búsqueda y filtros:** filtrado por código o nombre de asignatura, tipo de materia (*Propia*, *Familiar*, *Afín*, *Requisito*) y semestre.
* **Exportación e importación en Excel (`.xlsx`):** respaldo y recuperación del progreso curricular mediante `xlsx-js-style`.
* **Descarga de pensum oficial en PDF:** acceso directo al archivo PDF correspondiente a cada carrera desde `./pensums/`.
* **Preparado para SEO:** incluye metadatos `description`, etiquetas `canonical`, Open Graph, Twitter Cards, datos estructurados JSON-LD, `robots.txt` y `sitemap.xml`.

---

## Estructura del proyecto

```text
facyt-pensums-uc/
├── index.html                 # Portada de selección de carreras y enlaces del autor
├── simulador.html             # Vista principal de pensum, prelaciones y simulación por carrera
├── robots.txt                 # Directivas de rastreo para motores de búsqueda
├── sitemap.xml                # Mapa del sitio para indexación
├── js/
│   ├── simulator-core.js      # Lógica de prelaciones, filtros, estadísticas, XLSX y metadatos
│   ├── config-matematica.js
│   ├── config-fisica.js
│   ├── config-quimica.js
│   ├── config-biologia.js
│   └── config-computacion.js
└── pensums/
    ├── Biologia_Pensum.pdf
    ├── Computacion_Pensum.pdf
    ├── Fisica_Pensum.pdf
    ├── Matematica_Pensum.pdf
    └── Quimica_Pensum.pdf