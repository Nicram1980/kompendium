// Wspólne funkcje pomocnicze używane przez wszystkie moduły.
// także " i ' — wynik bywa wstawiany do atrybutów (data-pelna, data-dym, title…)
function escapeHtml(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }

// Bezpieczne dekodowanie fragmentu adresu (#…): „#50%” czy „#h/%E0” nie mogą rzucić URIError — wtedy tekst bez zmian.
function dekodujHash(s) { try { return decodeURIComponent(s); } catch (e) { return String(s ?? ''); } }
