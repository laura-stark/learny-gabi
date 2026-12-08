/* Learny – Einstellungen für dieses Studium.
   Alles, was sich zwischen Studien unterscheidet, steht hier. */
window.LEARNY = {
  /* Interne Kennungen – eigene für dieses Studium, damit Lernstand und
     Konten getrennt von der anderen Learny-Version bleiben.
     Nach dem ersten Benutzen NICHT mehr ändern. */
  storageKey: 'learny-gabi.v1',
  nameDomain: 'learny-gabi.local',

  /* Semester-Auswahl oben rechts. off: 1 = noch ausgegraut */
  semesters: [
    { id: 1, name: '1. Semester' }
  ],

  /* Fächer: id muss zur id in der Datendatei passen.
     Ohne file = „folgt“. exam = Klausurtermin (JJJJ-MM-TT).
     Beispiel: { id: 'xy', name: 'Fachname', sem: 1, exam: '2027-01-31', file: 'data-xy.js' } */
  subjects: [],

  /* Beispiel-Suchwörter im Suchfeld, z. B. 'z. B. Begriff A, Begriff B' */
  searchHint: ''
};
