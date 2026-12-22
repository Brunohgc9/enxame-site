/* Site publicado: não existe servidor com o cérebro. O jogo usa o modo "rápida", que sorteia as batalhas
   entre contagens do neurônio MN9 medidas antes (amostras.js), e avisa isso na tela. */
(async () => {
  const local = /^(localhost|127\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
  if (local && !location.search.includes("site")) return;
  try { if ((await fetch("status")).ok && (await (await fetch("status")).json()).motor !== undefined) return; } catch (e) { /* sem servidor */ }
  if (new URLSearchParams(location.search).has("chave")) return;  // servidor remoto com chave (Kaggle)
  window.SEM_CEREBRO = true;
  $("rapida").checked = true;
  const estilo = document.createElement("style");
  estilo.textContent = "#btnSala,#cerebro{display:none!important}#avisoSite{position:fixed;left:8px;bottom:8px;z-index:40;background:#14100acc;color:#eef2ea;padding:4px 10px;border-radius:8px;font-size:12px}";
  document.head.append(estilo);
  const aviso = document.createElement("div");
  aviso.id = "avisoSite";
  aviso.textContent = "Demonstração: batalhas sorteadas de medições gravadas do cérebro.";
  document.body.append(aviso);
})();
