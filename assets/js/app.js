(function () {
  'use strict';
  var STORAGE_KEY = 'anas_ps4_fw';
  var firmwareInfo = {
    '11.00': {title:'Browser chains are listed for 11.00',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'WebKitty lists CSSFontFace with Lapse/NetCtrl and Wobkot (Slopkit) with Lapse for this firmware. PPPwn is a separate route documented through 11.00 only.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty'],['PPPwn source (separate method)','https://github.com/TheOfficialFloW/PPPwn']]},
    '11.02': {title:'CSSFontFace / Wobkot browser chains are listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The WebKitty matrix lists CSSFontFace with Lapse/NetCtrl and Wobkot (Slopkit) with Lapse. PPPwn is not the method for 11.02.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '11.50': {title:'Wobkot (Slopkit) with Lapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty compatibility table lists Wobkot (Slopkit) with the Lapse kernel chain across this firmware range. Use the host-selected chain for the exact build.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '11.52': {title:'Wobkot (Slopkit) with Lapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty compatibility table lists Wobkot (Slopkit) with the Lapse kernel chain across this firmware range. Do not use adjacent-version assumptions for other hosts.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '12.00': {title:'Wobkot / Slopkit with Lapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'WebKitty lists Wobkot (Slopkit) with Lapse, and Slopkit with Lapse, for this firmware range. The selected chain and HEN payload are separate components.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '12.02': {title:'Wobkot / Slopkit with Lapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'WebKitty lists Wobkot (Slopkit) with Lapse, and Slopkit with Lapse, for this firmware range. Confirm the chain and payload versions on the live host.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '12.50': {title:'Slopkit with NetCtrl / Relapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty matrix lists Slopkit with NetCtrl and Slopkit with Relapse in the 12.50–13.00 and 12.50–13.52 ranges respectively.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '12.52': {title:'Slopkit with Relapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty matrix lists Slopkit with Relapse for this firmware range. The live host chooses the matching chain and supported HEN option.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '13.00': {title:'Slopkit with NetCtrl / Relapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty matrix lists Slopkit with NetCtrl through 13.00 and Slopkit with Relapse through 13.52.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '13.02': {title:'Slopkit with Relapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'WebKitty lists Slopkit with Relapse for 12.50–13.52. This is a separate path from the earlier 11.00–13.00 Slopkit/Lapse or NetCtrl flows.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '13.50': {title:'Slopkit with Relapse is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'WebKitty lists Slopkit with Relapse for 12.50–13.52. Choose the exact firmware on your console and review the current host messages.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '13.52': {title:'Slopkit with Relapse / Afterglow is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty matrix lists both Slopkit with Relapse and Slopkit with Afterglow around this firmware. The host manages the chain and payload selection.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]},
    '14.00': {title:'Slopkit with Afterglow is listed',status:'UPSTREAM MATRIX: SUPPORTED',tone:'verified',body:'The current WebKitty matrix lists Slopkit with Afterglow for firmware 14.00–14.02. Use the official live host and read its current warnings before starting.',links:[['Open WebKitty host','https://webkitty.arabpixel.net/'],['WebKitty source and firmware matrix','https://github.com/ArabPixel/WebKitty']]}
  };

  function ready(fn) {
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fn); }
    else { fn(); }
  }
  function setText(el, value) { if (el) { el.textContent = value; } }
  function detectPS4Firmware() {
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    var match = /PlayStation 4[\s/]+([0-9]+\.[0-9]{2})/i.exec(ua);
    return match ? match[1] : null;
  }
  function readSavedFirmware() {
    try { return window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null; }
    catch (e) { return null; }
  }
  function saveFirmware(version) {
    try {
      if (window.localStorage && version) { window.localStorage.setItem(STORAGE_KEY, version); }
    } catch (e) {}
  }
  function createLink(label, href) {
    var a = document.createElement('a');
    a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = label + ' ↗';
    return a;
  }
  function renderFirmwareDetail(version, target, noteText) {
    var info = firmwareInfo[version];
    if (!target || !info) { return; }
    var heading = document.createElement('div'); heading.className = 'selection-label'; heading.textContent = 'FIRMWARE ' + version;
    var title = document.createElement('div'); title.className = 'selection-title'; title.textContent = info.title;
    var badge = document.createElement('span'); badge.className = 'status-tag status-' + info.tone; badge.textContent = info.status;
    var p = document.createElement('p'); p.textContent = info.body;
    var links = document.createElement('div'); links.className = 'result-links';
    var i; for (i = 0; i < info.links.length; i += 1) { links.appendChild(createLink(info.links[i][0], info.links[i][1])); }
    target.innerHTML = '';
    target.appendChild(heading);
    if (noteText) {
      var autoNote = document.createElement('div');
      autoNote.className = 'detect-badge detect-badge-ok';
      autoNote.textContent = noteText;
      target.appendChild(autoNote);
    }
    target.appendChild(title); target.appendChild(badge); target.appendChild(p); target.appendChild(links);
  }
  function registerServiceWorker() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) { return; }
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') { return; }
    var swPath = window.location.pathname.indexOf('/pages/') !== -1 ? '../sw.js' : 'sw.js';
    try { navigator.serviceWorker.register(swPath)['catch'](function () {}); } catch (e) {}
  }

  ready(function () {
    var menu = document.querySelector('.menu-toggle');
    var nav = document.getElementById('primary-nav');
    if (menu && nav) {
      menu.addEventListener('click', function () {
        var open = menu.getAttribute('aria-expanded') === 'true';
        menu.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (open) { nav.classList.remove('open'); } else { nav.classList.add('open'); }
      });
    }
    var yearNodes = document.querySelectorAll('[data-year]');
    var year = String(new Date().getFullYear());
    var y; for (y = 0; y < yearNodes.length; y += 1) { setText(yearNodes[y], year); }

    var rows = document.querySelectorAll('[data-fw]');
    var detail = document.querySelector('[data-firmware-detail]');
    var r;
    function selectRow(row, noteText) {
      var j; for (j = 0; j < rows.length; j += 1) { rows[j].classList.remove('selected'); }
      row.classList.add('selected');
      var fw = row.getAttribute('data-fw');
      renderFirmwareDetail(fw, detail, noteText);
    }
    for (r = 0; r < rows.length; r += 1) {
      rows[r].addEventListener('click', function () {
        saveFirmware(this.getAttribute('data-fw'));
        selectRow(this, null);
      });
    }
    if (rows.length && detail) {
      var params = window.location.search || '';
      var match = /(?:\?|&)fw=([0-9.]+)/.exec(params);
      var targetFw = match ? match[1] : null;
      var note = null;
      if (!targetFw) {
        var detected = detectPS4Firmware();
        if (detected && firmwareInfo[detected]) {
          targetFw = detected;
          note = 'Auto-detected from PS4 browser: ' + detected + ' (verify in System Information)';
        } else {
          var saved = readSavedFirmware();
          if (saved && firmwareInfo[saved]) {
            targetFw = saved;
            note = 'Restored last selected firmware: ' + saved;
          }
        }
      }
      if (targetFw) {
        for (r = 0; r < rows.length; r += 1) {
          if (rows[r].getAttribute('data-fw') === targetFw) {
            selectRow(rows[r], note);
            break;
          }
        }
      }
    }

    var homeCta = document.getElementById('home-fw-cta');
    var homeCtaLabel = document.getElementById('home-fw-cta-label');
    var homeStatus = document.getElementById('home-fw-status');
    if (homeCta && homeCtaLabel) {
      var homeDetected = detectPS4Firmware();
      var homeSaved = readSavedFirmware();
      if (homeDetected && firmwareInfo[homeDetected]) {
        homeCta.setAttribute('href', 'pages/exploit-host.html?fw=' + homeDetected);
        homeCtaLabel.textContent = 'Start Jailbreaking (' + homeDetected + ')';
        if (homeStatus) {
          homeStatus.className = 'home-fw-status is-detected';
          homeStatus.innerHTML = '<span class="status-dot"></span><span>Auto-detected PS4 firmware ' + homeDetected + ' — ready to launch</span>';
        }
      } else if (homeDetected) {
        homeCta.setAttribute('href', 'pages/exploit-host.html');
        homeCtaLabel.textContent = 'Check Firmware Compatibility';
        if (homeStatus) {
          homeStatus.className = 'home-fw-status is-warn';
          homeStatus.innerHTML = '<span class="status-dot"></span><span>Detected PS4 ' + homeDetected + ' (outside 11.00–14.00 list)</span>';
        }
      } else if (homeSaved && firmwareInfo[homeSaved]) {
        homeCta.setAttribute('href', 'pages/exploit-host.html?fw=' + homeSaved);
        homeCtaLabel.textContent = 'Start Jailbreaking (' + homeSaved + ')';
        if (homeStatus) {
          homeStatus.className = 'home-fw-status is-saved';
          homeStatus.innerHTML = '<span class="status-dot"></span><span>Saved firmware ' + homeSaved + ' — tap to launch or change</span>';
        }
      }
    }

    var revealNodes = document.querySelectorAll('[data-reveal]');
    if (revealNodes.length && typeof IntersectionObserver !== 'undefined') {
      var j;
      for (j = 0; j < revealNodes.length; j += 1) {
        revealNodes[j].classList.add('reveal-ready');
      }
      var io = new IntersectionObserver(function (entries) {
        var e;
        for (e = 0; e < entries.length; e += 1) {
          if (entries[e].isIntersecting) {
            entries[e].target.classList.add('is-visible');
            io.unobserve(entries[e].target);
          }
        }
      }, { threshold: 0.12 });
      for (j = 0; j < revealNodes.length; j += 1) { io.observe(revealNodes[j]); }
    }

    registerServiceWorker();
  });
}());
