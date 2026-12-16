(function () {
  var host = window.location.hostname;
  var path = window.location.pathname.split("/").filter(Boolean);
  if (!host.endsWith(".github.io") || path.length === 0) return;

  var owner = host.slice(0, -".github.io".length);
  var repository = path[0];
  var issuesURL = "https://github.com/" + owner + "/" + repository + "/issues";

  document.querySelectorAll(".repository-link").forEach(function (link) {
    link.href = issuesURL;
  });
}());

(function () {
  var warning = document.getElementById("browser-warning");
  if (!warning) return;

  var ua = navigator.userAgent || "";
  var hasSafariEngine = /Safari/i.test(ua);
  var isOtherBrowser = /(CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|QQBrowser|MQQBrowser|MicroMessenger|Chrome|Chromium|Edg|OPR)/i.test(ua);
  var isSafari = hasSafariEngine && !isOtherBrowser;
  if (isSafari) return;

  warning.hidden = false;
  document.documentElement.classList.add("browser-warning-open");

  var close = document.getElementById("browser-warning-close");
  var copy = document.getElementById("copy-page-url");
  if (close) close.addEventListener("click", function () {
    warning.hidden = true;
    document.documentElement.classList.remove("browser-warning-open");
  });
  if (copy) copy.addEventListener("click", function () {
    navigator.clipboard.writeText(window.location.href).then(function () {
      copy.textContent = "网址已复制，请打开 Safari";
    }).catch(function () {
      window.prompt("请复制网址并在 Safari 中打开", window.location.href);
    });
  });
}());

(function () {
  var cards = document.querySelectorAll(".source-card[data-source-url]");
  if (!cards.length) return;

  var toast = document.querySelector(".toast");
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 1800);
  }

  cards.forEach(function (card) {
    var sourceURL = card.dataset.sourceUrl;
    var sourceName = card.dataset.sourceName || "直播源";
    var tubo = card.querySelector(".tubo-button");
    var tuboBeta = card.querySelector(".tubo-beta-button");
    var m3uhub = card.querySelector(".m3uhub-button");
    var aptv = card.querySelector(".aptv-copy-button");
    var cartv = card.querySelector(".cartv-copy-button");
    var copy = card.querySelector(".copy-button");

    if (tubo) {
      tubo.href = "tubo://import?url=" + encodeURIComponent(sourceURL)
        + "&name=" + encodeURIComponent(sourceName);
    }
    if (tuboBeta) {
      tuboBeta.href = "tubo-beta://import?url=" + encodeURIComponent(sourceURL)
        + "&name=" + encodeURIComponent(sourceName);
    }
    if (m3uhub) {
      m3uhub.href = "m3uhub://subscribe?url=" + encodeURIComponent(sourceURL);
    }
    if (cartv) {
      cartv.addEventListener("click", function (event) {
        event.preventDefault();
        navigator.clipboard.writeText(sourceURL).then(function () {
          showToast("CarTV 订阅链接已复制");
        }).catch(function () {
          window.prompt("请复制链接后粘贴到 CarTV", sourceURL);
        });
      });
    }
    if (aptv) {
      aptv.addEventListener("click", function (event) {
        event.preventDefault();
        navigator.clipboard.writeText(sourceURL).then(function () {
          showToast("APTV 订阅链接已复制");
        }).catch(function () {
          window.prompt("请复制链接后粘贴到 APTV", sourceURL);
        });
      });
    }
    if (copy) {
      var copyLabel = copy.dataset.copyLabel || "直播源地址";
      copy.addEventListener("click", function () {
        function promptCopy() { window.prompt("请复制" + copyLabel, sourceURL); }
        if (!navigator.clipboard) return promptCopy();
        navigator.clipboard.writeText(sourceURL).then(function () {
          showToast(copyLabel + "已复制");
        }).catch(promptCopy);
      });
    }
  });
}());
