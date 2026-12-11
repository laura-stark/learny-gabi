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
    { id: 1, name: 'ND-Coach' }
  ],

  /* Fächer: id muss zur id in der Datendatei passen.
     Ohne file = „folgt“. exam = Klausurtermin (JJJJ-MM-TT).
     Beispiel: { id: 'xy', name: 'Fachname', sem: 1, exam: '2027-01-31', file: 'data-xy.js' } */
  subjects: [
    { id: 'm1', name: 'Modul 1 · Grundlagen', sem: 1, file: 'data-m1.js' },
    { id: 'm2', name: 'Modul 2 · Nervensystem', sem: 1, file: 'data-m2.js' },
    { id: 'm3', name: 'Modul 3', sem: 1 },
    { id: 'm4', name: 'Modul 4', sem: 1 },
    { id: 'm5', name: 'Modul 5', sem: 1 },
    { id: 'm6', name: 'Modul 6', sem: 1 },
    { id: 'm7', name: 'Modul 7', sem: 1 },
    { id: 'm8', name: 'Modul 8', sem: 1 }
  ],

  /* Beispiel-Suchwörter im Suchfeld, z. B. 'z. B. Begriff A, Begriff B' */
  searchHint: 'z. B. Maskierung, soziales Modell, Hyperfokus'
};
