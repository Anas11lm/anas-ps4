(function () {
  'use strict';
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
  function createLink(label, href) {
    var a = document.createElement('a');
    a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = label + ' ↗';
    return a;
  }
  function renderFirmwareDetail(version, target) {
    var info = firmwareInfo[version];
    if (!target || !info) { return; }
    var heading = document.createElement('div'); heading.className = 'selection-label'; heading.textContent = 'FIRMWARE ' + version;
    var title = document.createElement('div'); title.className = 'selection-title'; title.textContent = info.title;
    var badge = document.createElement('span'); badge.className = 'status-tag status-' + info.tone; badge.textContent = info.status;
    var p = document.createElement('p'); p.textContent = info.body;
    var links = document.createElement('div'); links.className = 'result-links';
    var i; for (i = 0; i < info.links.length; i += 1) { links.appendChild(createLink(info.links[i][0], info.links[i][1])); }
    target.innerHTML = '';
    target.appendChild(heading); target.appendChild(title); target.appendChild(badge); target.appendChild(p); target.appendChild(links);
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
    var r; for (r = 0; r < rows.length; r += 1) {
      rows[r].addEventListener('click', function () {
        var j; for (j = 0; j < rows.length; j += 1) { rows[j].classList.remove('selected'); }
        this.classList.add('selected');
        renderFirmwareDetail(this.getAttribute('data-fw'), detail);
      });
    }
    if (rows.length && detail) {
      var params = window.location.search || '';
      var match = /(?:\?|&)fw=([0-9.]+)/.exec(params);
      if (match) {
        for (r = 0; r < rows.length; r += 1) {
          if (rows[r].getAttribute('data-fw') === match[1]) { rows[r].click(); break; }
        }
      }
    }

    var select = document.getElementById('host-firmware');
    var result = document.querySelector('[data-host-result]');
    if (select && result) {
      var renderHost = function (version) {
        var info = firmwareInfo[version];
        result.innerHTML = '';
        if (!info) {
          var placeholder = document.createElement('div'); placeholder.className = 'result-placeholder';
          var small = document.createElement('span'); small.textContent = 'PS4 / —';
          var title = document.createElement('b'); title.textContent = 'Awaiting firmware selection';
          var desc = document.createElement('p'); desc.textContent = 'Select a version to view method notes and trusted references.';
          placeholder.appendChild(small); placeholder.appendChild(title); placeholder.appendChild(desc); result.appendChild(placeholder); return;
        }
        var wrap = document.createElement('div'); wrap.className = 'result-content';
        var left = document.createElement('div'); var kicker = document.createElement('div'); kicker.className = 'result-kicker'; kicker.textContent = 'SELECTED FIRMWARE / ' + version;
        var h = document.createElement('h3'); h.textContent = info.title;
        var badge = document.createElement('span'); badge.className = 'result-status'; badge.textContent = info.status;
        var p = document.createElement('p'); p.textContent = info.body;
        left.appendChild(kicker); left.appendChild(h); left.appendChild(badge); left.appendChild(p);
        var right = document.createElement('div'); right.className = 'result-links';
        var label = document.createElement('div'); label.className = 'result-kicker'; label.textContent = 'TRUSTED DOCUMENTATION'; right.appendChild(label);
        var k; for (k = 0; k < info.links.length; k += 1) { right.appendChild(createLink(info.links[k][0], info.links[k][1])); }
        wrap.appendChild(left); wrap.appendChild(right); result.appendChild(wrap);
      };
      select.addEventListener('change', function () { renderHost(this.value); });
      var query = /(?:\?|&)fw=([0-9.]+)/.exec(window.location.search || '');
      if (query) { select.value = query[1]; renderHost(select.value); }
    }
  });
}());
