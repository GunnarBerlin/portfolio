/* Läuft synchron im <head>, bevor die Seite gezeichnet wird (verhindert Aufblitzen des Hellmodus).
   Klassisches Skript, kein Modul – funktioniert auch über file://. */
(function () {
  var root = document.documentElement;

  /* JS-Kennzeichnung für das CSS (muss immer laufen, auch ohne localStorage) */
  root.classList.add('js');

  /* Schlüssel muss mit THEME_KEY in app.js übereinstimmen */
  var KEY = 'portfolio-theme';
  var LEGACY_KEY = 'theme';   /* früherer Schlüssel – wird übernommen, aber nicht gelöscht */

  function valid(v) { return v === 'dark' || v === 'light'; }

  var theme = null;
  try {
    var store = window.localStorage;
    theme = store.getItem(KEY);
    if (!valid(theme)) {
      var legacy = store.getItem(LEGACY_KEY);
      theme = null;
      if (valid(legacy)) {
        theme = legacy;
        store.setItem(KEY, legacy);   /* bisherige Auswahl übernehmen */
      }
    }
  } catch (e) { /* localStorage nicht verfügbar → Hellmodus */ }

  /* Standard ist hell; die Systemeinstellung wird bewusst nicht ausgewertet */
  if (theme === 'dark') root.setAttribute('data-theme', 'dark');
})();
