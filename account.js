/* 台账站右上角账号菜单（登录后显示，可退出） */
(function () {
  var btn = document.getElementById('acctBtn');
  if (!btn) return;
  var me = null;

  function panel() {
    var p = document.getElementById('acctPanel');
    if (p) return p;
    p = document.createElement('div');
    p.id = 'acctPanel';
    p.className = 'acctPanel';
    function esc(x){ return String(x==null?'':x).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    p.innerHTML = '<div class="ap-name" id="apName">' + (me ? esc(me.name || me.code || '') : '—') + '</div>'
      + '<div class="ap-code" id="apCode">' + (me ? esc(me.code || '') : '') + '</div>'
      + '<button class="ap-out" id="apOut" type="button">退出登录</button>';
    document.body.appendChild(p);
    p.addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('apOut').addEventListener('click', function () {
      fetch('/rec/api/gate/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
        .catch(function () { })
        .then(function () { location.replace('/login.html'); });
    });
    return p;
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var p = panel();
    p.classList.toggle('on');
  });
  document.addEventListener('click', function () {
    var p = document.getElementById('acctPanel');
    if (p) p.classList.remove('on');
  });

  fetch('/rec/api/gate/me', { headers: { 'Accept': 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.ok) { btn.style.display = 'none'; return; }
      me = j;
      btn.textContent = (j.name || j.code || '账号').slice(0, 1);
      btn.title = (j.name || '') + ' · ' + (j.code || '');
      btn.style.display = '';
      var n = document.getElementById('apName'), c = document.getElementById('apCode');
      if (n) n.textContent = j.name || '';
      if (c) c.textContent = j.code || '';
    })
    .catch(function () { btn.style.display = 'none'; });
})();
