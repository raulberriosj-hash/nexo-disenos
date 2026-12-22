/* Lista de diseños. Para agregar uno, copia un bloque { ... }, y cambia sus datos.
   estado:  "Prototipo", "En revisión", "Aprobado" o "En desarrollo"
   fecha:   año-mes-día de la última actualización
   web:     enlace para verlo en línea. Déjalo "" si no tiene
   archivo: enlace al archivo en GitHub, para descargarlo cuando no hay enlace web
   repo:    enlace al repositorio
   privado: true si hay que tener acceso al repositorio para verlo */
const DISENOS = [
  {
    nombre: "Edición múltiple de proyectos GIT",
    descripcion: "Cambia la responsabilidad, el avance u otros datos de varios proyectos a la vez. Incluye filtros, orden y agrupación.",
    estado: "En revisión",
    fecha: "2026-12-22",
    imagen: "img/edicion-multiple.jpg",
    web: "",
    archivo: "https://github.com/raulberriosj-hash/nexo-edicion-multiple/blob/main/maqueta-edicion-multiple.html",
    repo: "https://github.com/raulberriosj-hash/nexo-edicion-multiple",
    privado: true
  },
  {
    nombre: "Análisis de Quiebre",
    descripcion: "Módulos de inteligencia artificial para la etapa Cierre Cliente: copilotos para jefes de proyecto y supervisores, auditor y continuidad.",
    estado: "Prototipo",
    fecha: "2026-12-21",
    imagen: "img/analisis-de-quiebre.jpg",
    web: "https://raulberriosj-hash.github.io/NEXO-Analisis-de-Quiebre/",
    archivo: "",
    repo: "https://github.com/raulberriosj-hash/NEXO-Analisis-de-Quiebre",
    privado: false
  },
  {
    nombre: "Cuadro de Mando B2B",
    descripcion: "Indicadores de la Agenda de Red: sincronización con Tigo, estado de las agendas, tiempos de gestión y cumplimiento.",
    estado: "Prototipo",
    fecha: "2026-12-22",
    imagen: "img/cuadro-de-mando.jpg",
    web: "https://raulberriosj-hash.github.io/cuadro-de-mando-b2b/",
    archivo: "",
    repo: "https://github.com/raulberriosj-hash/cuadro-de-mando-b2b",
    privado: false
  },
  {
    nombre: "Agenda de Red B2B",
    descripcion: "Agenda trabajos de red a partir de un proyecto y sus accesos, y permite seguir el envío de cada agenda.",
    estado: "En desarrollo",
    fecha: "2026-11-26",
    imagen: "img/agenda-de-red.jpg",
    web: "https://raulberriosj-hash.github.io/Agenda-Red-B2B/",
    archivo: "",
    repo: "https://github.com/raulberriosj-hash/Agenda-Red-B2B",
    privado: false
  }
];
