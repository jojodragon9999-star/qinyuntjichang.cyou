/* 青云梯推广页 — 轻量原生脚本（关闭 JS 时全站核心功能仍可用） */
(function () {
  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  var buttons = document.querySelectorAll("[data-copy-code]");
  buttons.forEach(function (btn) {
    var code = btn.getAttribute("data-copy-code") || "kexin888";
    var feedbackId = btn.getAttribute("aria-describedby");
    var feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;
    var defaultLabel = btn.textContent;
    var timer = null;

    function showSuccess() {
      btn.textContent = "已复制";
      if (feedbackEl) {
        feedbackEl.textContent = "已复制优惠码 " + code + "，请在结算页粘贴并核对应付金额。";
      }
      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.textContent = defaultLabel;
      }, 2400);
    }

    function showFailure() {
      btn.textContent = "请长按或选中复制";
      if (feedbackEl) {
        feedbackEl.textContent = "自动复制未成功，请长按或选中 " + code + " 手动复制。";
      }
      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.textContent = defaultLabel;
      }, 3600);
    }

    btn.addEventListener("click", function () {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
        navigator.clipboard.writeText(code).then(showSuccess).catch(function () {
          fallbackCopy(code, showSuccess, showFailure);
        });
      } else {
        fallbackCopy(code, showSuccess, showFailure);
      }
    });
  });

  function fallbackCopy(text, onSuccess, onFailure) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(area);
      if (ok) {
        onSuccess();
      } else {
        onFailure();
      }
    } catch (e) {
      onFailure();
    }
  }

  /* 移动端点击站内锚点后自动收起导航菜单 */
  var mobileNav = document.querySelector(".mobile-nav");
  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.removeAttribute("open");
      });
    });
  }
})();
