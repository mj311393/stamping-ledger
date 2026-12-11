/* GitHub 备用站门面：数据仍在，先挡一层口令（前端遮挡，非强鉴权） */
(function () {
  var KEY = 'ghz_ok';
  var PASS = 'jnstamp2026';

  document.documentElement.style.opacity = '1';
  var h = document.getElementById('ghzHide');
  if (h) h.remove();
  if (localStorage.getItem(KEY) === '1') return;

  var box = document.createElement('div');
  box.id = 'ghzBox';
  box.innerHTML = ''
    + '<div class="ghz-in">'
    + '  <div class="ghz-logo">宁</div>'
    + '  <p class="ghz-kicker">STAMPING WORKSHOP · BACKUP SITE</p>'
    + '  <h1>江宁基地冲压车间</h1>'
    + '  <p class="ghz-sub">质量工作台账 · GitHub 备用站</p>'
    + '  <input id="ghzP" type="password" placeholder="请输入访问口令" autocomplete="off">'
    + '  <button id="ghzGo" type="button">进 入</button>'
    + '  <p class="ghz-msg" id="ghzMsg"></p>'
    + '  <p class="ghz-tip">正式站：<a href="https://stamping.yilufa.site/">stamping.yilufa.site</a>（工号登录）</p>'
    + '</div>';
  document.body.appendChild(box);

  var css = document.createElement('style');
  css.textContent = ''
    + '#ghzBox{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;'
    + 'background:radial-gradient(120% 90% at 50% 0%,#17293c,#0b131c 55%,#070c12);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}'
    + '.ghz-in{width:min(360px,calc(100% - 40px));text-align:center;color:#eaf2f9}'
    + '.ghz-logo{width:54px;height:54px;margin:0 auto 16px;border-radius:16px;display:flex;align-items:center;justify-content:center;'
    + 'font-size:24px;font-weight:800;background:linear-gradient(150deg,#233b52,#16293a 60%,#0f1c28);border:1px solid rgba(150,190,220,.3)}'
    + '.ghz-kicker{margin:0 0 6px;font-size:9px;letter-spacing:2px;color:#93a7ba}'
    + '.ghz-in h1{margin:0 0 6px;font-size:24px;letter-spacing:3px}'
    + '.ghz-sub{margin:0 0 22px;font-size:12.5px;color:#93a7ba}'
    + '#ghzP{width:100%;height:48px;padding:0 14px;font-size:16px;color:#eaf2f9;background:rgba(255,255,255,.08);'
    + 'border:1px solid rgba(255,255,255,.2);border-radius:12px;outline:none;box-sizing:border-box}'
    + '#ghzGo{width:100%;height:50px;margin-top:12px;border:none;border-radius:12px;font-size:16px;font-weight:700;letter-spacing:5px;color:#fff;'
    + 'background:linear-gradient(150deg,#2f8d86,#1f646f 58%,#164a55);cursor:pointer}'
    + '.ghz-msg{margin:12px 0 0;font-size:13px;min-height:18px;color:#ff9aa8}'
    + '.ghz-tip{margin:18px 0 0;font-size:11.5px;color:#7d93a8}';
  document.head.appendChild(css);

  function go() {
    var v = document.getElementById('ghzP').value.trim();
    var m = document.getElementById('ghzMsg');
    if (v === PASS) {
      localStorage.setItem(KEY, '1');
      box.remove();
      css.remove();
    } else {
      m.textContent = '口令不对';
    }
  }
  document.getElementById('ghzGo').addEventListener('click', go);
  document.getElementById('ghzP').addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
  setTimeout(function () { var p = document.getElementById('ghzP'); if (p) p.focus(); }, 200);
})();
