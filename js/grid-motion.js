/**
 * GridMotion - 全局网格运动背景
 * 固定在视口，4行×7列网格随鼠标移动，奇偶行反向 + 惯性缓出
 */
(function () {
  'use strict';

  const ITEMS = [
    '🤖','📊','🎨','✍️','📱','🚀','💡',
    '📈','🎯','🔥','✨','⭐','🌟','💫',
    '🎬','📹','🎵','💻','🖥️','⌨️','🖱️',
    '📸','🎥','📡','🔮','🧠','⚡','🌐'
  ];

  const ROWS = 4;
  const COLS = 7;

  function init() {
    // 移除旧的 section 级 wrapper
    document.querySelectorAll('.gm-wrapper').forEach(el => el.remove());

    // 创建全局 fixed 背景层
    const bg = document.createElement('div');
    bg.className = 'gm-global-bg';

    const grid = document.createElement('div');
    grid.className = 'gm-grid';

    const rows = [];
    for (let r = 0; r < ROWS; r++) {
      const row = document.createElement('div');
      row.className = 'gm-row';
      row.style.willChange = 'transform';

      for (let c = 0; c < COLS; c++) {
        const idx = (r * COLS + c) % ITEMS.length;
        const cell = document.createElement('div');
        cell.className = 'gm-cell';

        const inner = document.createElement('div');
        inner.className = 'gm-inner';
        inner.textContent = ITEMS[idx] || '';

        cell.appendChild(inner);
        row.appendChild(cell);
      }
      grid.appendChild(row);
      rows.push(row);
    }

    bg.appendChild(grid);

    // 遮罩层（中心稍亮，边缘全透）
    const overlay = document.createElement('div');
    overlay.className = 'gm-overlay';
    bg.appendChild(overlay);

    document.body.prepend(bg);

    // 动画
    const targets = new Array(ROWS).fill(0);
    const currents = new Array(ROWS).fill(0);
    let mouseX = window.innerWidth / 2;

    const handleMouse = (e) => { mouseX = e.clientX; };
    const handleTouch = (e) => { mouseX = e.touches[0].clientX; };

    const animate = () => {
      for (let r = 0; r < ROWS; r++) {
        const direction = r % 2 === 0 ? 1 : -1;
        const normalized = mouseX / window.innerWidth;
        const offset = (normalized - 0.5) * 2;
        targets[r] = offset * 180 * direction;
        currents[r] += (targets[r] - currents[r]) * [0.06, 0.045, 0.035, 0.025][r];
        rows[r].style.transform = `translateX(${currents[r]}px)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    requestAnimationFrame(animate);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
