(function () {
  'use strict';
  var HOST_URL = 'https://webkitty.arabpixel.net/';
  var STORAGE_KEY = 'anas_ps4_fw';
  var matrix = {
    '11.00': { chain: 'CSSFontFace + Lapse / NetCtrl; Wobkot (Slopkit) + Lapse', note: 'The upstream matrix reports more than one chain for this firmware.' },
    '11.02': { chain: 'CSSFontFace + Lapse / NetCtrl; Wobkot (Slopkit) + Lapse', note: 'Use the host-selected chain for the exact firmware.' },
    '11.50': { chain: 'Wobkot (Slopkit) + Lapse', note: 'Do not use PPPwn; that project documents support only through 11.00.' },
    '11.52': { chain: 'Wobkot (Slopkit) + Lapse', note: 'Use the firmware-matched chain shown by the upstream host.' },
    '12.00': { chain: 'Wobkot (Slopkit) + Lapse; Slopkit + Lapse', note: 'More than one chain is listed upstream; the host manages the selection.' },
    '12.02': { chain: 'Wobkot (Slopkit) + Lapse; Slopkit + Lapse', note: 'Exact exploit/payload pairing remains important.' },
    '12.50': { chain: 'Slopkit + NetCtrl / Relapse', note: 'Choose the host-managed chain and supported HEN version.' },
    '12.52': { chain: 'Slopkit + Relapse', note: 'The upstream matrix reports Relapse support in this range.' },
    '13.00': { chain: 'Slopkit + NetCtrl / Relapse', note: 'The upstream matrix lists separate kernel paths for this version.' },
    '13.02': { chain: 'Slopkit + Relapse', note: 'Use the matching chain and HEN option offered by the host.' },
    '13.50': { chain: 'Slopkit + Relapse', note: 'Use the matching chain and HEN option offered by the host.' },
    '13.52': { chain: 'Slopkit + Relapse / Afterglow', note: 'Multiple paths are listed upstream. Let the host match your firmware.' },
    '14.00': { chain: 'Slopkit + Afterglow', note: 'The upstream matrix lists the Afterglow kernel chain for this firmware.' }
  };
  function ready(fn) {
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fn); }
    else { fn(); }
  }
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
  ready(function () {
    var select = document.getElementById('host-firmware');
    var result = document.getElementById('host-launch-result');
    var button = document.getElementById('host-launch-button');
    var status = document.getElementById('host-detect-status');
    if (!select || !result || !button) { return; }

    function setDetectStatus(text, tone) {
      if (!status) { return; }
      if (!text) {
        status.textContent = '';
        status.className = 'detect-badge is-hidden';
        return;
      }
      status.textContent = text;
      status.className = 'detect-badge ' + (tone ? 'detect-badge-' + tone : 'detect-badge-info');
    }

    function update() {
      var version = select.value;
      var info = matrix[version];
      result.innerHTML = '';
      if (!info) {
        var wait = document.createElement('b');
        wait.textContent = 'Waiting for firmware selection';
        var help = document.createElement('span');
        help.textContent = 'Choose your exact version to see its reported exploit chain.';
        result.appendChild(wait); result.appendChild(help);
        button.textContent = 'Select firmware first →';
        button.classList.add('is-disabled');
        button.setAttribute('aria-disabled', 'true');
        return;
      }
      var selected = document.createElement('b');
      selected.textContent = 'Firmware ' + version + ' · chain listed upstream';
      var chain = document.createElement('span');
      chain.textContent = info.chain;
      var note = document.createElement('span');
      note.className = 'host-chain-note';
      note.textContent = info.note;
      result.appendChild(selected); result.appendChild(chain); result.appendChild(note);
      button.textContent = 'Open PS4 jailbreak host →';
      button.classList.remove('is-disabled');
      button.setAttribute('aria-disabled', 'false');
      button.setAttribute('href', HOST_URL);
    }

    select.addEventListener('change', function () {
      if (select.value) { saveFirmware(select.value); }
      setDetectStatus('', '');
      update();
    });
    button.addEventListener('click', function (event) {
      if (button.getAttribute('aria-disabled') === 'true' || !matrix[select.value]) {
        event.preventDefault();
        select.focus();
      }
    });

    var query = /(?:\?|&)fw=([0-9.]+)/.exec(window.location.search || '');
    var detected = detectPS4Firmware();
    if (query && matrix[query[1]]) {
      select.value = query[1];
      setDetectStatus('Pre-selected from link: firmware ' + query[1], 'info');
    } else if (detected) {
      if (matrix[detected]) {
        select.value = detected;
        saveFirmware(detected);
        setDetectStatus('Auto-detected from PS4 browser: ' + detected + ' — verify in System Information', 'ok');
      } else {
        setDetectStatus('Detected PS4 firmware ' + detected + ' (outside the 11.00–14.00 list)', 'warn');
      }
    } else {
      var saved = readSavedFirmware();
      if (saved && matrix[saved]) {
        select.value = saved;
        setDetectStatus('Restored last selected firmware: ' + saved, 'info');
      } else {
        setDetectStatus('PS4 auto-detect runs automatically when opened on your console browser.', 'info');
      }
    }
    update();
  });
}());
