(() => {
  'use strict';

  const STAGE_W = 1600;
  const STAGE_H = 900;
  const ROW_TOPS = [92, 286, 480, 674];
  const ROW_NAMES = ['第一线', '第二线', '第三线', '第四线'];

  const STATUS = {
    normal:   { label: '正常', short: '在线', color: '#14ad5e', node: 'node-normal' },
    abnormal: { label: '异常', short: '告警', color: '#e31a32', node: 'node-abnormal' },
    standby:  { label: '待机', short: '待机', color: '#f39320', node: 'node-standby' },
    offline:  { label: '离线', short: '离线', color: '#8c98b3', node: 'node-offline' },
    rest:     { label: '休息', short: '休息', color: '#ebca21', node: 'node-offline' }
  };

  const TYPE = {
    printer:         { icon: 'ico-printer',      w: 80,  h: 90 },
    'printer-big':   { icon: 'ico-printer-big',  w: 108, h: 101 },
    cabinet:         { icon: 'ico-cabinet',      w: 64,  h: 83 },
    spi:             { icon: 'ico-spi',          w: 124, h: 99 },
    loader:          { icon: 'ico-loader',       w: 92,  h: 103 },
    'cabinet-slot':  { icon: 'ico-cabinet-slot', w: 62,  h: 81 },
    mounter:         { icon: 'ico-mounter',      w: 68,  h: 95 },
    tower:           { icon: 'ico-tower',        w: 52,  h: 91 },
    reflow:          { icon: 'ico-reflow',       w: 258, h: 103 },
    'aoi-yellow':    { icon: 'ico-aoi-yellow',   w: 108, h: 101 },
    'aoi-grey':      { icon: 'ico-aoi-grey',     w: 90,  h: 101 },
    'aoi-fan':       { icon: 'ico-aoi-fan',      w: 86,  h: 96 },
    rack:            { icon: 'ico-rack',         w: 86,  h: 96 },
    workstation:     { icon: 'ico-workstation',  w: 104, h: 88 }
  };

  const COMMON_EQUIPMENT = [
    { x: 62,   type: 'printer' },
    { x: 158,  type: 'printer-big' },
    { x: 247,  type: 'cabinet' },
    { x: 360,  type: 'spi' },
    { x: 474,  type: 'loader' },
    { x: 548,  type: 'cabinet-slot' },
    { x: 628,  type: 'mounter' },
    { x: 696,  type: 'mounter' },
    { x: 764,  type: 'mounter' },
    { x: 840,  type: 'loader' },
    { x: 911,  type: 'tower' },
    { x: 978,  type: 'cabinet' },
    { x: 1132, type: 'reflow' },
    { x: 1300, type: 'aoi-yellow' },
    { x: 1396, type: 'aoi-grey' },
    { x: 1490, type: 'aoi-fan' }
  ];

  const ROW4_EQUIPMENT = [
    { x: 62,   type: 'printer' },
    { x: 158,  type: 'printer-big' },
    { x: 247,  type: 'cabinet' },
    { x: 360,  type: 'spi' },
    { x: 474,  type: 'loader' },
    { x: 548,  type: 'cabinet-slot' },
    { x: 628,  type: 'mounter' },
    { x: 696,  type: 'mounter' },
    { x: 764,  type: 'mounter' },
    { x: 840,  type: 'loader' },
    { x: 911,  type: 'tower' },
    { x: 978,  type: 'cabinet' },
    { x: 1108, type: 'reflow', w: 242 },
    { x: 1262, type: 'aoi-yellow' },
    { x: 1348, type: 'aoi-grey' },
    { x: 1396, type: 'cabinet', w: 50, h: 65 },
    // 与前一机柜保持间距的独立人工工位，带人形图识
    { x: 1482, type: 'workstation' }
  ];

  /*
   * Fallback monitor data keeps the photographed board's numbering and readings.
   * At runtime the same shape is loaded from Supabase (table esd_monitors, see config.js);
   * this copy is only used when Supabase is not configured or cannot be reached.
   * slot: "main" sits below the machine; "top" is an auxiliary head mounted near the line.
   * extra monitors are part of the 117-point count but fall outside the photographed crop.
   */
  const FALLBACK_ROWS = [
    {
      equipment: COMMON_EQUIPMENT,
      monitors: [
        // main row
        ['1000-2', 60, 'main', 'normal', '0.0Ω'],
        ['1000-3', 155, 'main', 'normal', '0.3Ω'],
        ['1000-4', 250, 'main', 'normal', '0.3Ω'],
        ['1000-6', 360, 'main', 'normal', '0.3Ω'],
        ['1000-7', 440, 'main', 'normal', '0.3Ω'],
        ['1000-9', 495, 'main', 'normal', '0.4Ω'],
        ['1000-10', 535, 'main', 'abnormal', '100.0M'],
        ['1000-11', 587, 'main', 'standby', '100M'],
        ['1000-12', 646, 'main', 'normal', '0.7Ω'],
        ['1000-13', 707, 'main', 'normal', '2.8Ω'],
        ['1000-14', 770, 'main', 'normal', '0.4Ω'],
        ['1000-15', 829, 'main', 'normal', '0.4Ω'],
        ['1000-16', 877, 'main', 'normal', '0.99M'],
        ['1000-19', 933, 'main', 'normal', '0.6Ω'],
        ['1000-20', 988, 'main', 'normal', '0.4Ω'],
        ['1000-23', 1132, 'main', 'normal', '0.3Ω'],
        ['1000-24', 1300, 'main', 'normal', '0.2Ω'],
        ['1000-25', 1394, 'main', 'normal', '0.4Ω'],
        ['1000-26', 1484, 'main', 'normal', '0.3Ω'],
        // auxiliary heads
        ['1000-5', 298, 'top', 'normal', '1.07M'],
        ['1000-8', 512, 'top', 'normal', '1.06M'],
        ['1000-17', 798, 'top', 'normal', '1.06M'],
        ['1000-18', 865, 'top', 'standby', '100M'],
        ['1000-21', 950, 'top', 'standby', '100M'],
        ['1000-22', 1014, 'top', 'normal', '1.48M']
      ]
    },
    {
      equipment: COMMON_EQUIPMENT,
      monitors: [
        ['1001-2', 60, 'main', 'normal', '0.0Ω'],
        ['1001-3', 155, 'main', 'normal', '0.3Ω'],
        ['1001-4', 250, 'main', 'normal', '0.4Ω'],
        ['1001-6', 360, 'main', 'normal', '0.4Ω'],
        ['1001-7', 440, 'main', 'normal', '0.4Ω'],
        ['1001-9', 495, 'main', 'standby', '100M'],
        ['1001-10', 535, 'main', 'normal', '1.05M'],
        ['1001-11', 587, 'main', 'normal', '0.4Ω'],
        ['1001-12', 646, 'main', 'normal', '0.5Ω'],
        ['1001-13', 707, 'main', 'normal', '0.4Ω'],
        ['1001-14', 770, 'main', 'normal', '0.4Ω'],
        ['1001-15', 829, 'main', 'normal', '0.4Ω'],
        ['1001-16', 877, 'main', 'normal', '0.99M'],
        ['1001-17', 933, 'main', 'normal', '0.4Ω'],
        ['1001-18', 988, 'main', 'normal', '0.7Ω'],
        ['1001-21', 1132, 'main', 'normal', '0.3Ω'],
        ['1001-24', 1300, 'main', 'normal', '0.2Ω'],
        ['1001-25', 1394, 'main', 'normal', '0.5Ω'],
        ['1001-26', 1484, 'main', 'normal', '0.3Ω'],
        // auxiliary heads
        ['1001-5', 298, 'top', 'normal', '1.03M'],
        ['1001-8', 512, 'top', 'normal', '2.17M'],
        ['1002-0', 803, 'top', 'standby', '100M'],
        ['1002-1', 877, 'top', 'normal', '0.68M'],
        ['1001-19', 990, 'top', 'normal', '1.05M'],
        ['1001-20', 1052, 'top', 'standby', '100M'],
        ['1001-22', 1262, 'top', 'abnormal', '100.0Ω'],
        ['1001-23', 1303, 'top', 'normal', '1.63M']
      ]
    },
    {
      equipment: COMMON_EQUIPMENT,
      monitors: [
        ['1003-2', 60, 'main', 'normal', '0.2Ω'],
        ['1003-3', 155, 'main', 'normal', '0.0Ω'],
        ['1003-5', 250, 'main', 'normal', '0.5Ω'],
        ['1003-6', 360, 'main', 'normal', '0.7Ω'],
        ['1003-7', 438, 'main', 'normal', '0.8Ω'],
        ['1003-8', 500, 'main', 'normal', '1.09M'],
        ['1003-10', 535, 'main', 'standby', '100M'],
        ['1003-11', 587, 'main', 'normal', '0.8Ω'],
        ['1003-12', 646, 'main', 'normal', '1.1Ω'],
        ['1003-13', 707, 'main', 'normal', '1.5Ω'],
        ['1003-14', 770, 'main', 'normal', '0.5Ω'],
        ['1003-15', 829, 'main', 'normal', '0.3Ω'],
        ['1003-16', 933, 'main', 'offline', '1.04M'],
        ['1004-1', 988, 'main', 'normal', '0.3Ω'],
        ['1004-2', 1132, 'main', 'normal', '0.9Ω'],
        ['1004-3', 1300, 'main', 'normal', '0.2Ω'],
        ['1004-4', 1346, 'main', 'normal', '2.79M'],
        ['1004-5', 1394, 'main', 'normal', '0.4Ω'],
        ['1004-6', 1475, 'main', 'normal', '0.1Ω'],
        ['1004-7', 1518, 'main', 'normal', '0.3Ω'],
        // auxiliary heads
        ['1003-4', 298, 'top', 'normal', '1.06M'],
        ['1003-9', 512, 'top', 'normal', '1.48M'],
        ['1003-17', 938, 'top', 'normal', '4.41M'],
        ['1003-18', 992, 'top', 'normal', '1.13M'],
        ['1003-19', 1046, 'top', 'standby', '100M'],
        ['1004-0', 1100, 'top', 'standby', '100M']
      ]
    },
    {
      equipment: ROW4_EQUIPMENT,
      hideRegions: true,
      monitors: [
        ['1005-2', 60, 'main', 'normal', '0.1Ω'],
        ['1005-3', 155, 'main', 'normal', '0.0Ω'],
        ['1005-5', 250, 'main', 'normal', '0.5Ω'],
        ['1005-6', 360, 'main', 'normal', '0.7Ω'],
        ['1005-7', 440, 'main', 'normal', '0.7Ω'],
        ['1005-8', 500, 'main', 'normal', '0.8Ω'],
        ['1005-10', 535, 'main', 'normal', '0.9Ω'],
        ['1005-11', 587, 'main', 'normal', '0.5Ω'],
        ['1005-12', 646, 'main', 'normal', '0.6Ω'],
        ['1005-13', 707, 'main', 'normal', '0.4Ω'],
        ['1005-14', 770, 'main', 'normal', '0.4Ω'],
        ['1005-15', 829, 'main', 'normal', '0.5Ω'],
        ['1005-16', 880, 'main', 'normal', '0.7Ω'],
        ['1005-21', 978, 'main', 'normal', '0.3Ω'],
        ['1005-22', 1108, 'main', 'normal', '0.9Ω'],
        ['1005-23', 1262, 'main', 'normal', '0.2Ω'],
        ['1005-24', 1348, 'main', 'normal', '2.1M'],
        ['1005-25', 1396, 'main', 'normal', '0.4Ω'],
        ['1005-26', 1448, 'main', 'offline', '0.4Ω'],
        ['1005-27', 1492, 'main', 'normal', '0.4Ω'],
        ['1006-2', 1548, 'main', 'normal', '0.2Ω'],
        // auxiliary heads
        ['1005-4', 298, 'top', 'normal', '1.1M'],
        ['1005-9', 512, 'top', 'normal', '3.0M'],
        ['1005-17', 934, 'top', 'normal', '2.06M'],
        ['1005-18', 996, 'top', 'abnormal', '接地异常'],
        ['1005-19', 1054, 'top', 'standby', '100M'],
        ['1005-20', 1102, 'top', 'normal', '1.11M'],
        // 末端人工工位后侧：1006-1 位于 1006-2 正上方
        ['1006-1', 1548, 'rear', 'normal', '8.16M']
      ]
    }
  ];

  // Eleven further monitored points are configured on the system but sit outside the photographed viewport.
  const EXTRA_POINTS = [
    ['1000-1', 0, 'normal', '0.1Ω'],
    ['1002-2', 0, 'normal', '0.5Ω'],
    ['1001-1', 1, 'normal', '0.2Ω'],
    ['1003-1', 2, 'normal', '0.1Ω'],
    ['1004-8', 2, 'normal', '0.4Ω'],
    ['1005-1', 3, 'normal', '0.2Ω'],
    ['1006-3', 3, 'normal', '0.3Ω'],
    ['1003-20', 2, 'normal', '0.6Ω'],
    ['1003-21', 2, 'normal', '0.8Ω'],
    ['1005-28', 3, 'standby', '100M'],
    ['1006-2', 3, 'offline', '0.0Ω']
  ];

  const EQUIPMENT_BOTTOM = 118;
  const REGIONS = [
    { name: '印刷', x: 190 },
    { name: '锡膏检查', x: 386 },
    { name: '贴片', x: 712 },
    { name: '回流焊', x: 1184 },
    { name: '光学自动检查', x: 1434 }
  ];
  const TOP_REGIONS = [
    { name: '印刷', x: 172, dy: -3 },
    { name: '锡膏检查', x: 392, dy: 0 },
    { name: '贴片', x: 718, dy: 4 },
    { name: '回流焊', x: 1172, dy: -2 },
    { name: '光学自动检查', x: 1434, dy: 0 }
  ];

  const board = document.getElementById('board');
  const legend = document.getElementById('legend');
  const tooltip = document.getElementById('tooltip');
  const stage = document.getElementById('stage');
  const totalCount = document.getElementById('total-count');
  const clock = document.getElementById('clock');
  const dataSource = document.getElementById('data-source');

  const allMonitors = [];
  let activeFilter = null;
  let scale = 1;
  let activeMonitor = null;

  const DATA_CONFIG = window.ESD_CONFIG || {};
  const DATA_SLOTS = ['main', 'top', 'rear', 'extra'];
  const LINE_COUNT = FALLBACK_ROWS.length;
  const REFRESH_SECONDS = Math.max(5, Number(DATA_CONFIG.refreshSeconds) || 10);
  // Monitors closer than this (in stage px) get their labels nudged away from each other.
  const MIN_LABEL_GAP = 45;
  const LABEL_NUDGE = 8;
  let lastSignature = '';
  let currentSource = 'fallback';

  // Flatten the embedded fallback data into the same row shape the Supabase table returns.
  function fallbackMonitorList() {
    const list = [];
    FALLBACK_ROWS.forEach((row, line) => {
      row.monitors.forEach(([code, x, slot, status, value]) => {
        list.push([code, line, slot, x, status, value, 0]);
      });
    });
    EXTRA_POINTS.forEach(([code, line, status, value], order) => {
      list.push([code, line, 'extra', null, status, value, order]);
    });
    return list;
  }

  function normalizeMonitor(row) {
    const code = typeof row.code === 'string' ? row.code.trim() : '';
    const line = Number(row.line);
    const slot = row.slot;
    const status = row.status;
    const value = typeof row.resistance === 'string' ? row.resistance.trim() : '';
    const x = row.x === null || row.x === undefined ? null : Number(row.x);
    if (!code || !Number.isInteger(line) || line < 0 || line >= LINE_COUNT) return null;
    if (!DATA_SLOTS.includes(slot) || !STATUS[status] || !value) return null;
    if (slot !== 'extra' && !Number.isFinite(x)) return null;
    return [code, line, slot, slot === 'extra' ? null : x, status, value, Number(row.sort) || 0];
  }

  async function loadMonitorList() {
    const url = String(DATA_CONFIG.supabaseUrl || '').replace(/\/+$/, '');
    const key = String(DATA_CONFIG.supabaseAnonKey || '');
    if (!url || !key) return { list: fallbackMonitorList(), source: 'fallback', reason: '未配置 Supabase' };

    const table = String(DATA_CONFIG.table || 'esd_monitors');
    const fields = 'code,line,slot,x,status,resistance,sort';
    const endpoint = `${url}/rest/v1/${encodeURIComponent(table)}?select=${fields}&order=line.asc,sort.asc,id.asc`;
    try {
      const response = await fetch(endpoint, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        cache: 'no-store'
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rows = await response.json();
      const list = Array.isArray(rows) ? rows.map(normalizeMonitor).filter(Boolean) : [];
      if (!list.length) throw new Error('表中没有可用的监测点数据');
      return { list, source: 'supabase' };
    } catch (error) {
      console.warn('[ESD] Supabase 数据读取失败，改用本地演示数据：', error);
      return { list: fallbackMonitorList(), source: 'fallback', reason: error.message };
    }
  }

  // Group flat monitor rows back into the per-line structure the renderer expects.
  function groupMonitors(list) {
    const rows = FALLBACK_ROWS.map((row) => ({
      equipment: row.equipment,
      hideRegions: row.hideRegions,
      monitors: []
    }));
    const extras = [];
    list.forEach(([code, line, slot, x, status, value, sort]) => {
      if (slot === 'extra') extras.push({ code, line, status, value, sort });
      else rows[line].monitors.push([code, x, slot, status, value]);
    });
    rows.forEach((row) => row.monitors.sort((a, b) => a[1] - b[1]));
    extras.sort((a, b) => a.sort - b.sort || a.code.localeCompare(b.code));
    return { rows, extras };
  }

  function showDataSource(source, reason) {
    if (!dataSource) return;
    if (source === 'supabase') {
      dataSource.textContent = '数据来源：Supabase';
      dataSource.title = `监测点数据每 ${REFRESH_SECONDS} 秒从 Supabase 自动刷新`;
    } else {
      dataSource.textContent = '本地演示数据';
      dataSource.title = reason ? `未启用 Supabase 数据：${reason}` : '使用内置演示数据';
    }
  }

  // Rebuild the board only when the data actually changed, so the screen does not flicker while polling.
  function applyMonitorList(list, source, reason) {
    const signature = JSON.stringify(list);
    // Keep the last Supabase snapshot if a refresh fails temporarily (e.g. network blip).
    if (source === 'fallback' && currentSource === 'supabase' && lastSignature) {
      if (dataSource) {
        dataSource.textContent = 'Supabase 刷新失败，显示上次数据';
        dataSource.title = reason ? `刷新失败：${reason}` : '刷新失败，稍后自动重试';
      }
      return;
    }
    currentSource = source;
    showDataSource(source, reason);
    if (signature === lastSignature) return;
    lastSignature = signature;

    hideTooltip();
    allMonitors.length = 0;
    board.replaceChildren();
    legend.replaceChildren();

    const { rows, extras } = groupMonitors(list);
    buildBoard(rows, extras);
    buildLegend();
    if (activeFilter) applyFilterStyles();
    fitStage();
  }

  function stationFor(x, rowIndex) {
    if (x < 215) return '印刷';
    if (x < 405) return '锡膏检查';
    if (x < 1035) return '贴片';
    if (x < 1270) return '回流焊';
    if (x > 1425) return '人工工位';
    return '光学自动检查';
  }

  function make(tag, className) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function renderEquipment(row, rowIndex, rowTop) {
    row.equipment.forEach((eq) => {
      const config = TYPE[eq.type];
      const w = eq.w || config.w;
      const h = eq.h || config.h;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'machine');
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('aria-hidden', 'true');
      svg.style.left = `${eq.x}px`;
      svg.style.top = `${rowTop + EQUIPMENT_BOTTOM - h}px`;
      svg.style.width = `${w}px`;
      svg.style.height = `${h}px`;
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', `#${config.icon}`);
      svg.appendChild(use);
      board.appendChild(svg);
    });
  }

  function renderRegions(row, rowIndex, rowTop) {
    REGIONS.forEach((region) => {
      const label = make('span', 'region');
      label.textContent = region.name;
      label.style.left = `${region.x}px`;
      label.style.top = `${rowTop + 194}px`;
      if (row.hideRegions) label.style.display = 'none';
      board.appendChild(label);
    });

    if (rowIndex === 0) {
      TOP_REGIONS.forEach((region) => {
        const label = make('span', 'region top');
        label.textContent = region.name;
        label.style.left = `${region.x}px`;
        label.style.top = `${rowTop + region.dy}px`;
        board.appendChild(label);
      });
    }
  }

  function renderMonitor(data, row, rowIndex, rowTop) {
    const [id, x, slot, status, value] = data;
    const isTop = slot === 'top';
    const isRear = slot === 'rear';
    const topOffset = isRear ? 36 : isTop ? (rowIndex === 0 ? -8 : 1) : 121;
    // Neighbouring monitors that sit too close get their ID/value nudged apart so the text never touches.
    const sameSlot = row.monitors.filter((m) => m[2] === slot).map((m) => m[1]).sort((a, b) => a - b);
    const position = sameSlot.indexOf(x);
    const leftGap = position > 0 ? x - sameSlot[position - 1] : Infinity;
    const rightGap = position < sameSlot.length - 1 ? sameSlot[position + 1] - x : Infinity;
    let nudge = 0;
    if (leftGap < MIN_LABEL_GAP && rightGap < MIN_LABEL_GAP) nudge = position % 2 ? LABEL_NUDGE : -LABEL_NUDGE;
    else if (rightGap < MIN_LABEL_GAP) nudge = -LABEL_NUDGE;
    else if (leftGap < MIN_LABEL_GAP) nudge = LABEL_NUDGE;
    const nudgeClass = nudge < 0 ? ' label-left' : nudge > 0 ? ' label-right' : '';

    const button = make('button', `monitor${isTop ? ' is-top' : ''}${isRear ? ' is-rear' : ''}${nudgeClass}`);
    button.type = 'button';
    button.style.left = `${x}px`;
    button.style.top = `${rowTop + topOffset}px`;
    button.dataset.id = id;
    button.dataset.status = status;
    button.dataset.value = value;
    button.dataset.line = ROW_NAMES[rowIndex];
    button.dataset.station = stationFor(x, rowIndex);
    button.dataset.slot = isRear ? '末端人工工位后侧' : isTop ? '辅助监测头' : '设备主机位';
    button.setAttribute('aria-label', `${id}，${STATUS[status].label}，接地电阻 ${value}`);

    const idEl = make('span', 'monitor-id');
    idEl.textContent = id;
    button.appendChild(idEl);

    const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    node.setAttribute('class', 'node');
    node.setAttribute('viewBox', '0 0 48 50');
    node.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${STATUS[status].node}`);
    node.appendChild(use);
    button.appendChild(node);

    const valueEl = make('span', `value${/[\u4e00-\u9fa5]/.test(value) ? ' is-text' : ''}`);
    valueEl.textContent = value;
    button.appendChild(valueEl);

    button.addEventListener('pointerenter', () => showTooltip(button));
    button.addEventListener('pointerleave', hideTooltip);
    button.addEventListener('focus', () => showTooltip(button));
    button.addEventListener('blur', hideTooltip);
    button.addEventListener('click', () => showTooltip(button));

    board.appendChild(button);
    allMonitors.push(button);
  }

  function renderExtraPoints(extras) {
    extras.forEach(({ code, line, status, value }, index) => {
      const button = make('button', 'monitor is-extra');
      button.type = 'button';
      button.dataset.id = code;
      button.dataset.status = status;
      button.dataset.value = value;
      button.dataset.line = ROW_NAMES[line];
      button.dataset.station = '画面外监测点';
      button.dataset.slot = '系统已配置';
      button.style.left = `${-100 - index * 20}px`;
      button.style.top = `-200px`;
      button.setAttribute('aria-hidden', 'true');
      allMonitors.push(button);
    });
  }

  function buildBoard(rows, extras) {
    rows.forEach((row, rowIndex) => {
      const rowTop = ROW_TOPS[rowIndex];
      renderEquipment(row, rowIndex, rowTop);
      renderRegions(row, rowIndex, rowTop);
      row.monitors.forEach((monitor) => renderMonitor(monitor, row, rowIndex, rowTop));
    });
    renderExtraPoints(extras);
  }

  function buildLegend() {
    const counts = { normal: 0, abnormal: 0, standby: 0, offline: 0, rest: 0 };
    allMonitors.forEach((monitor) => {
      const status = monitor.dataset.status;
      if (Object.prototype.hasOwnProperty.call(counts, status)) counts[status] += 1;
    });

    totalCount.textContent = String(allMonitors.length);

    Object.keys(STATUS).forEach((key) => {
      const button = make('button', 'legend-item');
      button.type = 'button';
      button.dataset.filter = key;
      button.setAttribute('aria-pressed', 'false');

      const swatch = make('i', `swatch ${key}`);
      swatch.setAttribute('aria-hidden', 'true');
      const text = document.createTextNode(`${STATUS[key].label}：`);
      const number = make('span', 'legend-count');
      number.textContent = String(counts[key]);

      button.append(swatch, text, number);
      button.addEventListener('click', () => toggleFilter(key));
      legend.appendChild(button);
    });
  }

  function applyFilterStyles() {
    document.querySelectorAll('.legend-item').forEach((item) => {
      const isActive = item.dataset.filter === activeFilter;
      item.classList.toggle('is-active', isActive);
      item.classList.toggle('is-muted', Boolean(activeFilter) && !isActive);
      item.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    allMonitors.forEach((monitor) => {
      monitor.classList.toggle('is-dim', Boolean(activeFilter) && monitor.dataset.status !== activeFilter);
    });
  }

  function toggleFilter(status) {
    activeFilter = activeFilter === status ? null : status;
    hideTooltip();
    applyFilterStyles();
  }

  function showTooltip(monitor) {
    if (activeFilter && monitor.dataset.status !== activeFilter) return;
    activeMonitor = monitor;
    const status = monitor.dataset.status;
    const info = STATUS[status];
    tooltip.dataset.status = status;
    tooltip.innerHTML = `
      <div class="tooltip-head">
        <span class="tooltip-id">${monitor.dataset.id}</span>
        <span class="tooltip-state">${info.label}</span>
      </div>
      <div class="tooltip-row"><span>所属产线</span><b>${monitor.dataset.line}</b></div>
      <div class="tooltip-row"><span>所在工位</span><b>${monitor.dataset.station}</b></div>
      <div class="tooltip-row"><span>监测点位</span><b>${monitor.dataset.slot}</b></div>
      <div class="tooltip-row"><span>接地电阻</span><b class="tooltip-value">${monitor.dataset.value}</b></div>
      <div class="tooltip-row"><span>判定标准</span><b>≤ 10 Ω</b></div>
    `;
    tooltip.hidden = false;

    const monitorRect = monitor.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const x = (monitorRect.left + monitorRect.width / 2 - stageRect.left) / scale;
    const yTop = (monitorRect.top - stageRect.top) / scale;
    const yBottom = (monitorRect.bottom - stageRect.top) / scale;
    const tipW = tooltip.offsetWidth;
    const tipH = tooltip.offsetHeight;

    let left = Math.max(12, Math.min(STAGE_W - tipW - 12, x - tipW / 2));
    let top = yTop - tipH - 12;
    if (top < 10) top = Math.min(STAGE_H - tipH - 10, yBottom + 10);

    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(top)}px`;
  }

  function hideTooltip() {
    activeMonitor = null;
    tooltip.hidden = true;
  }

  function fitStage() {
    scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
    const offsetX = (window.innerWidth - STAGE_W * scale) / 2;
    const offsetY = (window.innerHeight - STAGE_H * scale) / 2;
    stage.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    if (activeMonitor) showTooltip(activeMonitor);
  }

  function startClock() {
    // The photographed panel was captured at 08:35; the footer clock continues from that reading.
    let seconds = 8 * 3600 + 35 * 60 + 10;
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const h = Math.floor(seconds / 3600) % 24;
      const m = Math.floor(seconds / 60) % 60;
      const s = seconds % 60;
      clock.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
      seconds += 1;
    };
    tick();
    window.setInterval(tick, 1000);
  }

  let refreshing = false;
  async function refresh() {
    if (refreshing || document.hidden) return;
    refreshing = true;
    try {
      const { list, source, reason } = await loadMonitorList();
      applyMonitorList(list, source, reason);
    } finally {
      refreshing = false;
    }
  }

  async function start() {
    await refresh();
    startClock();
    window.setInterval(refresh, REFRESH_SECONDS * 1000);
    // Refresh immediately when the screen wakes up, regains focus or the network comes back.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    window.addEventListener('focus', refresh);
    window.addEventListener('online', refresh);
  }

  window.addEventListener('resize', fitStage);
  window.addEventListener('orientationchange', () => window.setTimeout(fitStage, 80));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideTooltip();
  });
  document.addEventListener('pointerdown', (event) => {
    if (!event.target.closest('.monitor') && !event.target.closest('.legend-item')) hideTooltip();
  });

  start();
})();
