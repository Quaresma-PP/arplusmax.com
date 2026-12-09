(function () {
  // Data de hoje (dd/mm/aaaa)
  var d = new Date();
  var hoje = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoje; });

  // Checkout por kit (links de produto da CartPanda da ArMax), mantendo UTMs e o que a UTMify acrescentar.
  var CHECKOUT = {
    "1": "https://armax.mycartpanda.com/checkout/215141733:1",
    "2": "https://armax.mycartpanda.com/checkout/215141731:1",
    "3": "https://armax.mycartpanda.com/checkout/215141729:1"
  };
  var btn = document.getElementById("btn-comprar");
  function kitAtual() {
    var r = document.querySelector('input[name="kit"]:checked');
    return r ? r.value : "2";
  }
  function urlCheckout(kit) {
    var base = CHECKOUT[kit] || CHECKOUT["2"];
    if (!base) return "#oferta";
    var u = new URL(base);
    var q = new URLSearchParams(window.location.search);
    q.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    return u.toString();
  }
  var kitImg = document.getElementById("kit-img");
  var kitAlt = { "1": "1 ArMax 3 em 1", "2": "Kit com 2 ArMax 3 em 1", "3": "Kit com 3 ArMax 3 em 1" };
  ["1", "2", "3"].forEach(function (n) { var im = new Image(); im.src = "media/kit" + n + ".jpg"; });
  function atualiza() {
    var kit = kitAtual();
    if (btn) btn.href = urlCheckout(kit);
    if (kitImg && kitAlt[kit]) { kitImg.src = "media/kit" + kit + ".jpg"; kitImg.alt = kitAlt[kit]; }
    document.querySelectorAll(".kit").forEach(function (k) {
      var i = k.querySelector("input");
      k.classList.toggle("is-on", !!(i && i.checked));
    });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", atualiza); });
  if (btn) btn.addEventListener("click", function () { btn.href = urlCheckout(kitAtual()); });
  atualiza();

  // Vídeos leves: nada de vídeo baixa na abertura. Cada vídeo só carrega (capa + vídeo)
  // quando a pessoa chega perto dele rolando, e pausa quando sai da tela.
  var vids = document.querySelectorAll("video.loop");
  function carrega(v) {
    if (v.dataset.poster) { v.poster = v.dataset.poster; v.removeAttribute("data-poster"); }
    if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute("data-src"); v.preload = "auto"; }
  }
  function toca(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if ("IntersectionObserver" in window) {
    var perto = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { carrega(en.target); perto.unobserve(en.target); } });
    }, { rootMargin: "600px 0px" });
    var tela = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { carrega(v); toca(v); } else { v.pause(); }
      });
    }, { rootMargin: "100px 0px" });
    var inicia = function () { vids.forEach(function (v) { perto.observe(v); tela.observe(v); }); };
    // O primeiro vídeo espera a página abrir (texto e capa aparecem antes)
    if (document.readyState === "complete") inicia(); else window.addEventListener("load", inicia);
  } else {
    vids.forEach(function (v) { carrega(v); toca(v); });
  }
})();
