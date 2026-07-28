const $ = (id) => document.getElementById(id);

const connectorData = {
  "phase1-wrist-tool": { title: "腕部工具快换接口", layers: ["磁性捕获", "锥面定位", "双机械锁", "预充电", "实时控制", "高速数据", "独立安全线"] },
  "desktop-arm-shoulder": { title: "桌面站肩部承载接口", layers: ["定位基准", "承载锁止", "动力与数据", "安全状态"] },
  "mobile-arm-shoulder": { title: "移动载体肩部承载接口", layers: ["定位基准", "承载锁止", "质量惯量上报", "安全状态"] },
  "aerial-light-tool": { title: "轻量飞行工具接口", layers: ["轻量定位", "自保持锁止", "功耗预算", "飞控安全线"] }
};

// Shared mechanical references. A locked relationship either inherits its parent
// transform or pivots from one of these anchors; it is never positioned twice.
const sceneAnchors = Object.freeze({
  armMigration: {
    deskShoulder: { x: 194, y: 292 },
    elbow: { x: 328, y: 220 },
    wristHinge: { x: 451, y: 253 },
    mobileShoulder: { x: 705, y: 278 }
  },
  aerialCoordination: { carrierInterface: { x: 337, y: 244 } },
  highAltitude: { carrierInterface: { x: 256, y: 302 } },
  humanoidBalance: {
    headNeck: { x: 470, y: 180 },
    leftShoulder: { x: 370, y: 242 },
    rightShoulder: { x: 570, y: 242 },
    leftHip: { x: 415, y: 398 },
    rightHip: { x: 525, y: 398 }
  },
  upperLimb: { torsoShoulder: { x: 492, y: 246 } }
});

function renderMechanicalJoint({ x, y, radius = 26, type = "elbow", id = "", connectorId = "" }) {
  const identity = id ? ` id="${id}"` : "";
  const interfaceTier = connectorId.includes("aerial") ? "aerial" : type === "shoulder" ? "load" : "tool";
  const connector = connectorId ? ` class="connector-hotspot interface-${interfaceTier}" data-connector-id="${connectorId}" data-interface-tier="${interfaceTier}"` : "";
  const bolts = `
    <circle cx="${-radius * .54}" cy="${-radius * .54}" r="3" class="svg-bolt" />
    <circle cx="${radius * .54}" cy="${-radius * .54}" r="3" class="svg-bolt" />
    <circle cx="${-radius * .54}" cy="${radius * .54}" r="3" class="svg-bolt" />
    <circle cx="${radius * .54}" cy="${radius * .54}" r="3" class="svg-bolt" />`;

  if (type === "shoulder") {
    return `
      <g${identity}${connector} transform="translate(${x} ${y})">
        <circle r="${radius + 9}" class="svg-gear-ring" />
        <circle r="${radius + 5}" class="svg-interface-recess" />
        <ellipse rx="${radius + 6}" ry="${radius * .56}" transform="rotate(-32)" class="svg-axis-ring" />
        <ellipse rx="${radius * .56}" ry="${radius + 6}" transform="rotate(32)" class="svg-axis-ring" />
        <circle r="${radius}" class="svg-joint" /><circle r="${radius * .62}" class="svg-joint-inner" />
        <circle r="${radius * .22}" class="svg-accent" />
        <rect x="${radius * .4}" y="${-radius * .54}" width="${radius * .88}" height="${radius * 1.08}" rx="${radius * .22}" class="svg-metal-soft" />
        <circle cx="${radius * .84}" cy="0" r="${radius * .31}" class="svg-axis-ring" />
        <rect x="${radius * .87}" y="${-radius * .87}" width="${radius * .23}" height="${radius * .31}" rx="3" class="svg-lock-tab" />
        <path d="M${-radius * .48} ${-radius * .44}C${-radius * .14} ${-radius * .64} ${radius * .17} ${-radius * .63} ${radius * .48} ${-radius * .4}" class="svg-material-highlight" />
        ${bolts}
      </g>`;
  }

  if (type === "wrist") {
    return `
      <g${identity}${connector} transform="translate(${x} ${y})">
        <circle r="${radius + 6}" class="svg-gear-ring" /><circle r="${radius}" class="svg-accent-stroke" />
        <circle r="${radius * .63}" class="svg-axis-ring" /><circle r="${radius * .31}" class="svg-joint-inner" />
        <rect x="${-radius * .16}" y="${-radius * .94}" width="${radius * .32}" height="${radius * .34}" rx="2" class="svg-lock-tab" />
        <rect x="${radius * .58}" y="${-radius * .16}" width="${radius * .34}" height="${radius * .32}" rx="2" class="svg-lock-tab" />
        <path d="M${radius * .02} ${-radius * .82}l${radius * .18} ${radius * .18}l${-radius * .18} ${radius * .18}" class="svg-alignment-key" />
        <circle cx="${radius * .38}" cy="${-radius * .37}" r="${Math.max(2, radius * .1)}" class="svg-accent" />
        <circle cx="${radius * .5}" cy="0" r="${Math.max(2, radius * .1)}" class="svg-accent" />
        <circle cx="${radius * .38}" cy="${radius * .37}" r="${Math.max(2, radius * .1)}" class="svg-accent" />
      </g>`;
  }

  return `
    <g${identity}${connector} transform="translate(${x} ${y})">
      <circle r="${radius + 5}" class="svg-gear-ring" /><circle r="${radius}" class="svg-joint" />
      <circle r="${radius * .62}" class="svg-joint-inner" /><circle r="${radius * .25}" class="svg-axis-ring" />
      <rect x="${radius * .38}" y="${-radius * .46}" width="${radius * .75}" height="${radius * .92}" rx="${radius * .2}" class="svg-metal-soft" />
      <circle cx="${radius * .76}" cy="0" r="${radius * .25}" class="svg-axis-ring" />
      <path d="M${-radius * .52} ${-radius * .38}C${-radius * .2} ${-radius * .58} ${radius * .18} ${-radius * .56} ${radius * .48} ${-radius * .32}" class="svg-material-highlight" />
      <path d="M${-radius * .78} ${radius * .45}C${-radius * .18} ${radius * .88} ${radius * .24} ${radius * .86} ${radius * .58} ${radius * .51}" class="svg-cable-guide" />
      ${bolts}
    </g>`;
}

function renderLoadBearingJoint({ x, y, radius = 36, connectorId = "", id = "" }) {
  const identity = id ? ` id="${id}"` : "";
  const connector = connectorId ? ` class="connector-hotspot interface-load" data-connector-id="${connectorId}" data-interface-tier="load"` : "";
  return `
    <g${identity}${connector} transform="translate(${x} ${y})">
      <circle r="${radius + 11}" class="svg-gear-ring svg-interface-tier-load" />
      <circle r="${radius + 4}" class="svg-interface-recess" />
      <circle r="${radius}" class="svg-joint" /><circle r="${radius * .59}" class="svg-joint-inner" />
      <circle r="${radius * .26}" class="svg-axis-ring" />
      <rect x="${radius * .64}" y="${-radius * .37}" width="${radius * .5}" height="${radius * .74}" rx="${radius * .16}" class="svg-metal-soft" />
      <rect x="${-radius * .19}" y="${-radius * 1.05}" width="${radius * .38}" height="${radius * .31}" rx="3" class="svg-lock-tab" />
      <rect x="${-radius * .19}" y="${radius * .74}" width="${radius * .38}" height="${radius * .31}" rx="3" class="svg-lock-tab" />
      <circle cx="${radius * .4}" cy="${-radius * .4}" r="3" class="svg-bolt" /><circle cx="${radius * .4}" cy="${radius * .4}" r="3" class="svg-bolt" />
      <path d="M${-radius * .58} ${-radius * .3}C${-radius * .18} ${-radius * .62} ${radius * .22} ${-radius * .55} ${radius * .52} ${-radius * .28}" class="svg-material-highlight" />
    </g>`;
}

function renderFlightInterface({ x, y, radius = 22, connectorId = "aerial-light-tool", id = "" }) {
  const identity = id ? ` id="${id}"` : "";
  return `
    <g${identity} class="connector-hotspot interface-aerial" data-connector-id="${connectorId}" data-interface-tier="aerial" transform="translate(${x} ${y})">
      <circle r="${radius + 6}" class="svg-gear-ring svg-interface-tier-aerial" />
      <circle r="${radius}" class="svg-accent-stroke" /><circle r="${radius * .53}" class="svg-interface-recess" />
      <path d="M0 ${-radius * .8}l${radius * .18} ${radius * .2}l${-radius * .18} ${radius * .2}" class="svg-alignment-key" />
      <circle cx="${radius * .42}" cy="${-radius * .3}" r="${Math.max(2, radius * .1)}" class="svg-status-led" data-channel="power" />
      <circle cx="${radius * .5}" cy="0" r="${Math.max(2, radius * .1)}" class="svg-status-led" data-channel="data" />
      <circle cx="${radius * .42}" cy="${radius * .3}" r="${Math.max(2, radius * .1)}" class="svg-status-led" data-channel="id" />
    </g>`;
}

function renderRobotHead({ id, x, y, scale = 1, connectorId = "" }) {
  const connector = connectorId ? ` class="connector-hotspot" data-connector-id="${connectorId}"` : "";
  return `
    <g id="${id}" transform="translate(${x} ${y}) scale(${scale})">
      <rect x="0" y="0" width="108" height="78" rx="28" class="svg-metal" />
      <rect x="18" y="24" width="72" height="21" rx="10" class="svg-sensor-window" />
      <circle cx="31" cy="34" r="7" class="svg-accent" /><circle cx="77" cy="34" r="7" class="svg-accent" />
      <rect x="47" y="28" width="14" height="12" rx="3" class="svg-metal-soft" />
      <circle cx="31" cy="57" r="2.2" class="svg-bolt" /><circle cx="42" cy="57" r="2.2" class="svg-bolt" /><circle cx="53" cy="57" r="2.2" class="svg-bolt" /><circle cx="64" cy="57" r="2.2" class="svg-bolt" /><circle cx="75" cy="57" r="2.2" class="svg-bolt" />
      <path d="M31 67h46M35 72h38" class="svg-detail" opacity=".38" />
      <g${connector}>
        <ellipse cx="54" cy="86" rx="27" ry="10" class="svg-axis-ring" /><circle cx="54" cy="88" r="17" class="svg-joint" />
        <circle cx="54" cy="88" r="8" class="svg-joint-inner" /><circle cx="54" cy="101" r="18" class="svg-accent-stroke" />
        <rect x="50" y="82" width="8" height="7" rx="2" class="svg-lock-tab" />
      </g>
    </g>`;
}

function renderDexterousHand({ id = "", x, y, scale = 1, direction = 1, connectorId = "" }) {
  const identity = id ? ` id="${id}"` : "";
  const connector = connectorId ? ` class="connector-hotspot" data-connector-id="${connectorId}"` : "";
  const partId = (part) => id ? ` id="${id}${part}"` : "";
  return `
    <g${identity} transform="translate(${x} ${y}) scale(${direction * scale} ${scale})">
      <g${connector}>
        <circle cx="0" cy="0" r="19" class="svg-accent-stroke" /><circle cx="0" cy="0" r="11" class="svg-joint-inner" />
        <rect x="-3" y="-18" width="7" height="8" rx="2" class="svg-lock-tab" />
      </g>
      <rect x="15" y="-29" width="50" height="58" rx="18" class="svg-metal" />
      <path d="M25-15h24M25-5h26M25 5h20" class="svg-detail" opacity=".36" />
      <g${partId("Thumb")}><circle cx="29" cy="24" r="8" class="svg-joint" /><path d="M31 27l18 16 11 10" class="svg-detail" stroke-width="6" /><circle cx="49" cy="43" r="5" class="svg-joint" /><circle cx="60" cy="53" r="4.5" class="svg-accent" /></g>
      <g${partId("Finger1")}><path d="M57-20l24-13 18 8" class="svg-detail" stroke-width="7" /><circle cx="57" cy="-20" r="5" class="svg-joint" /><circle cx="81" cy="-33" r="4" class="svg-joint" /><circle cx="99" cy="-25" r="4" class="svg-accent" /></g>
      <g${partId("Finger2")}><path d="M61-8l28-7 19 6" class="svg-detail" stroke-width="7" /><circle cx="61" cy="-8" r="5" class="svg-joint" /><circle cx="89" cy="-15" r="4" class="svg-joint" /><circle cx="108" cy="-9" r="4" class="svg-accent" /></g>
      <g${partId("Finger3")}><path d="M62 5l28 4 18 8" class="svg-detail" stroke-width="7" /><circle cx="62" cy="5" r="5" class="svg-joint" /><circle cx="90" cy="9" r="4" class="svg-joint" /><circle cx="108" cy="17" r="4" class="svg-accent" /></g>
      <g${partId("Finger4")}><path d="M57 18l22 13 14 14" class="svg-detail" stroke-width="7" /><circle cx="57" cy="18" r="5" class="svg-joint" /><circle cx="79" cy="31" r="4" class="svg-joint" /><circle cx="93" cy="45" r="4" class="svg-accent" /></g>
    </g>`;
}

function renderFutureAerialCarrier({ id, x, y, scale = 1, label = "FUTURE AERIAL CARRIER" }) {
  return `
    <g id="${id}" transform="translate(${x} ${y}) scale(${scale})">
      <rect x="48" y="28" width="94" height="36" rx="15" class="svg-future-carrier" />
      <path d="M62 31L24 8M128 31l38-23M62 60L24 82M128 60l38 22" class="svg-future-carrier" />
      <ellipse cx="18" cy="5" rx="25" ry="6" class="svg-future-carrier" /><ellipse cx="172" cy="5" rx="25" ry="6" class="svg-future-carrier" />
      <ellipse cx="18" cy="85" rx="25" ry="6" class="svg-future-carrier" /><ellipse cx="172" cy="85" rx="25" ry="6" class="svg-future-carrier" />
      <circle cx="95" cy="72" r="13" class="svg-future-carrier" /><path d="M89 72h12M95 66v12" class="svg-future-carrier" />
      <text x="2" y="111" class="svg-future-text">${label}</text>
    </g>`;
}

const sceneLibrary = {
  smartInterface: {
    kicker: "GENERATION 01 · CHAPTER 01 / SMART INTERFACE",
    title: "统一智能接口",
    goal: "验证模块接近、磁力捕获、精密定位、机械锁止以及身份识别。",
    acceptance: "完成 1,000 次自动对接；断电不脱落；模块在 2 秒内完成身份识别与技能加载。",
    duration: 12000,
    status: ["寻找接口", "磁力捕获", "机械锁止", "身份识别完成"],
    beats: [
      { at: 0, label: "场景建立与接口待命" },
      { at: .1, label: "工具模块远距离接近" },
      { at: .26, label: "磁力捕获与角度修正" },
      { at: .44, label: "定位键进入与机械锁止" },
      { at: .62, label: "安全状态确认" },
      { at: .73, label: "预充电与电源上线" },
      { at: .84, label: "数据、身份与技能识别" },
      { at: .94, label: "腕部轻微自检完成" }
    ],
    issues: [
      { icon: "🔒", category: "机械", title: "磁吸不能单独承载", why: "肩、腕和工具接口同时承受拉力、剪切、扭矩与冲击，单纯磁吸会产生剥离风险。", solution: "磁力只负责捕获与找正；使用锥面定位、旋转卡口或球锁完成承载，并设置双重锁止检测。", x: 610, y: 274, time: 70 },
      { icon: "⚡", category: "电气", title: "盲插触点要避免打火", why: "模块靠近时，电源触点可能先于地线接触，也可能因偏斜、污染和磨损导致阻抗上升。", solution: "使用分级触点、预充电、浮动端子、过流保护和接触健康监测。", x: 585, y: 232, time: 82 },
      { icon: "🧠", category: "软件", title: "插上后立即认识新模块", why: "系统必须知道模块自由度、重量、质心、限位、传感器与可用技能。", solution: "每个模块存储数字身份证与能力描述，连接后自动校验版本、加载模型并执行安全校准。", x: 704, y: 170, time: 94 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="54" y1="434" x2="886" y2="434" class="svg-floor" />
        <text x="58" y="72" class="svg-muted-text">ROBOT BODY / WRIST TOOL CHANGER</text>
        <ellipse cx="456" cy="421" rx="318" ry="15" class="svg-contact-shadow" />
        ${renderFutureAerialCarrier({ id: "p1FutureAerial", x: 748, y: 66, scale: .58 })}
      </g>
      <g id="p1Body" data-depth="midground">
        <rect x="122" y="188" width="210" height="226" rx="48" class="svg-metal" />
        <path d="M148 239h158M228 204v178" class="svg-detail" opacity=".35" />
        ${renderRobotHead({ id: "p1Head", x: 174, y: 94, scale: .9, connectorId: "phase1-head-neck" })}
        ${renderMechanicalJoint({ x: 323, y: 228, radius: 36, type: "shoulder", connectorId: "phase1-shoulder" })}
        <g id="p1Arm">
          <rect x="340" y="208" width="136" height="42" rx="19" class="svg-metal" />
          <path d="M361 219h92M361 239h73" class="svg-detail" opacity=".42" />
          <path d="M351 248C398 268 439 267 472 246" class="svg-cable-guide" />
          ${renderMechanicalJoint({ x: 481, y: 229, radius: 28, type: "elbow", connectorId: "phase1-elbow" })}
          <rect x="506" y="211" width="110" height="36" rx="17" class="svg-metal" />
          <path d="M522 223h76" class="svg-detail" opacity=".42" />
          ${renderMechanicalJoint({ x: 620, y: 229, radius: 23, type: "wrist", connectorId: "phase1-wrist-tool" })}
        </g>
      </g>
      <g id="p1Tool" data-depth="foreground" transform="translate(0 0)">
        ${renderDexterousHand({ id: "p1DexterousHand", x: 674, y: 230, scale: .72, connectorId: "phase1-wrist-tool" })}
      </g>
      <g id="p1CaptureField" data-depth="foreground" opacity="0" transform="translate(620 229)">
        <circle r="52" class="svg-magnetic-field" /><circle r="37" class="svg-magnetic-field" />
      </g>
      <g id="p1Alignment" data-depth="foreground" opacity="0">
        <path d="M639 213l17 16-17 16" class="svg-alignment-key" />
        <path d="M650 218h16M650 240h16" class="svg-alignment-key" opacity=".55" />
      </g>
      <g id="p1LockRing" data-depth="foreground" opacity="0" transform="translate(620 229)">
        <circle r="31" class="svg-lock-ring" /><path d="M-18-22h11M18-22h-11M-18 22h11M18 22h-11" class="svg-lock-tab" />
      </g>
      <g id="p1LockPins" data-depth="foreground" opacity="0" transform="translate(620 229)">
        <circle cx="-20" cy="0" r="4" class="svg-status-led" /><circle cx="20" cy="0" r="4" class="svg-status-led" />
      </g>
      <g id="p1Safety" data-depth="foreground" opacity="0"><path d="M590 163h60l-10 18h-40z" class="svg-safety-line" /><text x="587" y="153" class="svg-ui-micro">SAFE LOCK</text></g>
      <g id="p1Signal" data-depth="foreground" opacity="0">
        <rect x="694" y="88" width="170" height="113" rx="16" class="svg-technical-card" />
        <text x="712" y="111" class="svg-ui-title">INTERFACE STATUS</text>
        <text x="731" y="135" class="svg-ui-micro">POWER</text><text x="731" y="157" class="svg-ui-micro">DATA</text>
        <text x="731" y="179" class="svg-ui-micro">SAFETY / ID</text>
        <path d="M710 130h15M710 152h15" class="svg-data-line" /><path d="M710 174h15" class="svg-safety-line" />
      </g>
      <g id="p1PowerChannel" data-depth="foreground" opacity="0"><path d="M725 130h104" class="svg-power-line" /><circle cx="839" cy="130" r="4" class="svg-status-led" data-channel="power" /></g>
      <g id="p1DataChannel" data-depth="foreground" opacity="0"><path d="M725 152h104" class="svg-data-line" /><circle cx="839" cy="152" r="4" class="svg-status-led" data-channel="data" /></g>
      <g id="p1IdentityChannel" data-depth="foreground" opacity="0"><path d="M725 174h45" class="svg-safety-line" /><path d="M776 174h53" class="svg-id-line" /><circle cx="839" cy="174" r="4" class="svg-status-led" data-channel="id" /></g>
      <g id="p1SelfCheck" data-depth="foreground" opacity="0"><path d="M346 184h28l9 9 15-18" class="svg-detail" /><text x="342" y="165" class="svg-ui-micro">WRIST CHECK</text></g>
      <g id="p1Lock" data-depth="foreground" opacity="0"><path d="M596 189l22-20 22 20" class="svg-detail"/><path d="M602 189v18h34v-18" class="svg-detail"/></g>
    `,
    animate(t) {
      const approach = phase(t, .1, .25);
      const capture = phase(t, .25, .38, easeOut);
      const lock = phase(t, .44, .59);
      const safe = phase(t, .6, .7);
      const power = phase(t, .72, .79);
      const data = phase(t, .79, .86);
      const identity = phase(t, .86, .93);
      const selfCheck = phase(t, .94, .99);
      transform("p1Tool", -22 * approach - 32 * capture, 13 * (1 - approach), -8 * (1 - approach) + 1.5 * (1 - capture), 674, 230);
      opacity("p1CaptureField", phase(t, .18, .28) * (1 - phase(t, .43, .52)));
      transform("p1CaptureField", 0, 0, 42 * capture, 0, 0, "translate(620 229)");
      opacity("p1Alignment", phase(t, .31, .44));
      opacity("p1LockRing", lock);
      transform("p1LockRing", 0, 0, -72 * (1 - lock) + 4 * oscillate(t, lock, 4), 0, 0, "translate(620 229)");
      opacity("p1LockPins", phase(t, .55, .64));
      opacity("p1Lock", lock);
      opacity("p1Safety", safe);
      opacity("p1Signal", phase(t, .72, .88));
      opacity("p1PowerChannel", power);
      opacity("p1DataChannel", data);
      opacity("p1IdentityChannel", identity);
      opacity("p1SelfCheck", selfCheck);
      transform("p1Arm", 0, 0, selfCheck * oscillate(t, 1.2, 4), 323, 228);
    }
  },
  armMigration: {
    kicker: "GENERATION 01 · CHAPTER 03 / ARM MIGRATION",
    title: "整条机械臂跨载体迁移",
    goal: "让同一条手臂在桌面工作站与移动机器人之间复用，并自动恢复坐标与技能。",
    acceptance: "迁移后末端定位误差小于 2 mm；30 秒内恢复工作；错误载体或错误模块不能解锁。",
    duration: 14000,
    status: ["桌面任务结束", "机械臂解锁", "跨载体迁移", "坐标与动力学重建"],
    beats: [
      { at: 0, label: "桌面任务完成" },
      { at: .12, label: "机械臂进入安全折叠姿态" },
      { at: .28, label: "肩部高扭矩锁止释放" },
      { at: .42, label: "移动载体缓慢对位" },
      { at: .58, label: "新载体捕获与机械锁止" },
      { at: .72, label: "坐标、质量与惯量重建" },
      { at: .88, label: "低功率标定动作" },
      { at: .96, label: "跨载体迁移完成" }
    ],
    issues: [
      { icon: "📐", category: "标定", title: "换载体后重建坐标系", why: "安装姿态、基准面与传感器外参都会变化，原来的路径不能直接复用。", solution: "使用高重复精度机械基准、视觉标定靶与自动外参校准，将迁移误差压缩到毫米级。", x: 680, y: 250, time: 78 },
      { icon: "⚖️", category: "动力学", title: "重新计算质量与惯量", why: "手臂安装到移动底盘后会改变整机重心、制动距离与倾覆边界。", solution: "模块上报质量、质心、惯量和最大运动包络，载体实时更新动力学模型与速度限制。", x: 705, y: 384, time: 88 },
      { icon: "🛑", category: "安全", title: "迁移过程中禁止误动作", why: "锁止未完成、零点未知或载体未稳定时，任何关节动作都可能造成碰撞。", solution: "采用独立安全总线、受控上电状态机与双确认机制；未通过校验时只允许低功率自检。", x: 540, y: 185, time: 62 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="48" y1="438" x2="892" y2="438" class="svg-floor" />
        <text x="58" y="70" class="svg-muted-text">DESKTOP BASE → MOBILE ROBOT BASE</text>
        <path d="M300 350C430 309 561 309 673 350" class="svg-dashed" opacity=".46" />
        <ellipse cx="193" cy="429" rx="141" ry="13" class="svg-contact-shadow" /><ellipse cx="770" cy="429" rx="119" ry="14" class="svg-contact-shadow" />
        ${renderFutureAerialCarrier({ id: "p2FutureAerial", x: 748, y: 106, scale: .56, label: "FUTURE CARRIER" })}
      </g>
      <g id="p2Desk" data-depth="midground">
        <rect x="64" y="360" width="260" height="72" rx="20" class="svg-metal" />
        <rect x="106" y="300" width="174" height="60" rx="18" class="svg-metal-soft" />
        <text x="149" y="337" class="svg-muted-text">DESKTOP</text>
        ${renderMechanicalJoint({ x: 194, y: 292, radius: 32, type: "shoulder", connectorId: "desktop-arm-shoulder" })}
      </g>
      <g id="p2Arm" data-depth="foreground">
        ${renderMechanicalJoint({ x: 194, y: 292, radius: 34, type: "shoulder", connectorId: "desktop-arm-shoulder" })}
        <g id="p2UpperLink">
          <rect x="194" y="274" width="153" height="36" rx="17" transform="rotate(-28.5 194 292)" class="svg-metal" />
          <path d="M203 286C244 269 286 241 322 223" class="svg-cable-guide" />
        </g>
        <g id="p2ForeLink">
          ${renderMechanicalJoint({ x: 328, y: 220, radius: 26, type: "elbow", connectorId: "phase1-elbow" })}
          <rect x="328" y="204" width="128" height="32" rx="15" transform="rotate(15 328 220)" class="svg-metal" />
          ${renderMechanicalJoint({ x: 451, y: 253, radius: 23, type: "elbow" })}
          <g id="p2WristLink">
            <rect x="451" y="239" width="101" height="28" rx="13" transform="rotate(-15 451 253)" class="svg-metal" />
            ${renderMechanicalJoint({ x: 548, y: 226, radius: 18, type: "wrist", connectorId: "phase1-wrist-tool" })}
            ${renderDexterousHand({ id: "p2Hand", x: 570, y: 219, scale: .45, connectorId: "phase1-wrist-tool" })}
          </g>
        </g>
      </g>
      <g id="p2FoldGuide" data-depth="foreground" opacity="0"><path d="M212 184h132M290 160v93" class="svg-dashed" /><text x="194" y="145" class="svg-ui-micro">SAFE FOLD</text></g>
      <g id="p2DeskRelease" data-depth="foreground" opacity="0"><circle cx="194" cy="292" r="48" class="svg-lock-ring" /><text x="139" y="255" class="svg-ui-micro">RELEASED</text></g>
      <g id="p2Mobile" data-depth="midground">
        <rect x="674" y="340" width="192" height="90" rx="27" class="svg-metal" />
        <circle cx="714" cy="432" r="22" class="svg-metal-soft"/><circle cx="824" cy="432" r="22" class="svg-metal-soft"/>
        <rect x="716" y="235" width="108" height="107" rx="30" class="svg-metal" />
        <path d="M736 273h68M770 247v79" class="svg-detail" opacity=".35" />
        ${renderMechanicalJoint({ x: 705, y: 278, radius: 30, type: "shoulder", connectorId: "mobile-arm-shoulder" })}
      </g>
      <g id="p2Data" data-depth="foreground" opacity="0">
        <path d="M588 116h246" class="svg-calibration-line"/><text x="603" y="97" class="svg-label">FRAME · MASS · INERTIA · SKILLS</text>
      </g>
      <g id="p2Frame" data-depth="foreground" opacity="0">
        <path d="M680 252h78M705 226v80" class="svg-danger" />
        <text x="736" y="222" class="svg-muted-text">AUTO CALIBRATION</text>
      </g>
      <g id="p2Capture" data-depth="foreground" opacity="0"><circle cx="705" cy="278" r="47" class="svg-magnetic-field" /><path d="M681 278h48M705 254v48" class="svg-alignment-key" /></g>
      <g id="p2MobileLock" data-depth="foreground" opacity="0"><circle cx="705" cy="278" r="39" class="svg-lock-ring" /><circle cx="731" cy="278" r="5" class="svg-status-led" data-channel="safety" /><text x="735" y="247" class="svg-ui-micro">TORQUE LOCK</text></g>
      <g id="p2Model" data-depth="foreground" opacity="0"><rect x="636" y="118" width="228" height="74" rx="13" class="svg-technical-card" /><text x="654" y="142" class="svg-ui-title">MODEL RELOAD</text><text x="654" y="164" class="svg-ui-copy">FRAME · MASS · CoG · INERTIA</text><path d="M654 177h183" class="svg-calibration-line" /></g>
    `,
    animate(t) {
      const fold = phase(t, .12, .28);
      const release = phase(t, .28, .42);
      const align = phase(t, .42, .57);
      const transfer = phase(t, .58, .75);
      const lock = phase(t, .75, .84);
      const model = phase(t, .84, .93);
      const calibrate = phase(t, .93, .99);
      const carrierDelta = {
        x: sceneAnchors.armMigration.mobileShoulder.x - sceneAnchors.armMigration.deskShoulder.x,
        y: sceneAnchors.armMigration.mobileShoulder.y - sceneAnchors.armMigration.deskShoulder.y
      };
      const transferX = carrierDelta.x * transfer;
      const transferY = -19 * Math.sin(transfer * Math.PI) + carrierDelta.y * align;
      transform("p2ForeLink", 0, 0, 46 * fold * (1 - phase(t, .72, .88)), sceneAnchors.armMigration.elbow.x, sceneAnchors.armMigration.elbow.y);
      // The wrist link must hinge at its proximal elbow, not at the distal wrist.
      // It remains inside p2ForeLink so a carrier transfer moves the complete arm as one body.
      transform("p2WristLink", 0, 0, -34 * fold * (1 - phase(t, .72, .88)), sceneAnchors.armMigration.wristHinge.x, sceneAnchors.armMigration.wristHinge.y);
      transform("p2Arm", transferX, transferY, 2.2 * Math.sin(transfer * Math.PI), sceneAnchors.armMigration.deskShoulder.x, sceneAnchors.armMigration.deskShoulder.y);
      opacity("p2FoldGuide", fold * (1 - release));
      opacity("p2DeskRelease", release * (1 - phase(t, .58, .66)));
      opacity("p2Capture", phase(t, .62, .72) * (1 - lock));
      opacity("p2MobileLock", lock);
      opacity("p2Data", model);
      opacity("p2Model", model);
      opacity("p2Frame", calibrate);
      transform("p2Arm", transferX, transferY, 2.2 * Math.sin(transfer * Math.PI) + calibrate * oscillate(t, 1.1, 4), sceneAnchors.armMigration.deskShoulder.x, sceneAnchors.armMigration.deskShoulder.y);
    }
  },
  aerialCoordination: {
    kicker: "GENERATION 02 · CHAPTER 02 / FLIGHT-ARM COORDINATION",
    title: "飞臂协同控制",
    goal: "先装配飞行平台，再接入轻量小臂，通过视觉伺服和柔顺控制完成低作用力抓取。",
    acceptance: "载荷变化下稳定悬停；抓取反力可控；失效时物体不会无保护坠落。",
    duration: 13000,
    status: ["无人机框架展开", "轻量飞臂接入", "目标视觉锁定", "柔顺抓取完成"],
    beats: [
      { at: 0, label: "旋翼预检与转速建立" },
      { at: .12, label: "起飞与微姿态修正" },
      { at: .28, label: "接近目标并减速" },
      { at: .48, label: "视觉伺服锁定目标" },
      { at: .63, label: "轻量机械臂伸出与反作用补偿" },
      { at: .78, label: "自保持夹爪抓取" },
      { at: .88, label: "重心变化与飞控恢复稳定" },
      { at: .96, label: "轻量抓取完成" }
    ],
    issues: [
      { icon: "🔋", category: "载荷", title: "机械臂重量侵蚀续航", why: "飞行平台对质量、重心和气动阻力极其敏感，完整人形手臂通常不适合直接上天。", solution: "采用专用轻量小臂、低自由度机构、空心线束和明确的载荷预算；只复用接口协议与末端工具。", x: 382, y: 318, time: 42 },
      { icon: "↔️", category: "飞控", title: "抓取反力扰动姿态", why: "机械臂运动和接触目标都会产生反作用力、反作用扭矩与重心变化。", solution: "将飞控与机械臂力控联合优化，使用柔顺关节、扰动观测器和慢速接触策略。", x: 612, y: 288, time: 70 },
      { icon: "👁️", category: "感知", title: "平台抖动下持续视觉伺服", why: "无人机、机械臂和目标可能同时运动，单次识别不足以完成精准接近。", solution: "融合深度相机、末端相机和惯导，持续更新目标位姿并闭环修正末端路径。", x: 786, y: 180, time: 82 },
      { icon: "🪝", category: "安全", title: "断电不能直接掉落", why: "空中抓取物一旦脱落，会对人员和设备产生额外风险。", solution: "使用自保持夹爪、机械保险、载荷检测、受控释放区和任务级风险边界。", x: 765, y: 260, time: 94 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="50" y1="438" x2="892" y2="438" class="svg-floor" />
        <text x="58" y="70" class="svg-muted-text">DRONE ASSEMBLY → VISUAL SERVO → COMPLIANT GRASP</text>
        <ellipse cx="485" cy="420" rx="360" ry="15" class="svg-contact-shadow" />
      </g>
      <g id="p3Shelf" data-depth="background">
        <rect x="792" y="126" width="104" height="310" rx="12" class="svg-metal-soft" />
        <path d="M792 217h104M792 309h104" class="svg-detail" opacity=".45" />
        <rect id="p3Object" x="824" y="169" width="43" height="48" rx="9" class="svg-accent-stroke" />
        <circle cx="846" cy="193" r="7" class="svg-accent" />
      </g>
      <g id="p3Drone" data-depth="midground" opacity="0">
        <rect x="244" y="175" width="186" height="68" rx="26" class="svg-metal" />
        <path d="M264 181l-84-60M410 181l86-60M264 238l-82 59M410 238l87 58" class="svg-detail" stroke-width="6" />
        <ellipse id="p3RotorNW" cx="160" cy="108" rx="77" ry="12" class="svg-rotor svg-rotor-active" />
        <ellipse id="p3RotorNE" cx="518" cy="108" rx="77" ry="12" class="svg-rotor svg-rotor-active" />
        <ellipse id="p3RotorSW" cx="160" cy="309" rx="77" ry="12" class="svg-rotor svg-rotor-active" />
        <ellipse id="p3RotorSE" cx="518" cy="309" rx="77" ry="12" class="svg-rotor svg-rotor-active" />
        <rect x="291" y="187" width="92" height="19" rx="9" class="svg-sensor-window" />
        <circle cx="311" cy="196" r="5" class="svg-accent" /><rect x="330" y="190" width="15" height="12" rx="3" class="svg-metal-soft" /><circle cx="363" cy="196" r="5" class="svg-accent" />
        <path d="M292 217h90M337 181v44" class="svg-detail" opacity=".38" />
        ${renderFlightInterface({ x: 337, y: 244, radius: 25, connectorId: "aerial-light-tool" })}
        <g id="p3Arm" data-depth="foreground" opacity="0">
          ${renderFlightInterface({ x: 337, y: 244, radius: 24, connectorId: "aerial-light-tool" })}
          <rect x="354" y="256" width="124" height="32" rx="15" transform="rotate(23 354 256)" class="svg-metal" />
          ${renderMechanicalJoint({ x: 473, y: 305, radius: 22, type: "elbow" })}
          <rect x="492" y="290" width="107" height="30" rx="14" transform="rotate(-10 492 290)" class="svg-metal" />
          ${renderMechanicalJoint({ x: 601, y: 286, radius: 19, type: "elbow" })}
          <rect x="620" y="271" width="82" height="28" rx="13" transform="rotate(-17 620 271)" class="svg-metal" />
          <g id="p3Gripper" transform="translate(705 248)">
            <circle cx="0" cy="19" r="17" class="svg-accent-stroke" /><circle cx="0" cy="19" r="9" class="svg-joint-inner" />
            <path d="M14 11l43-20M15 20l48 3M13 29l39 24" class="svg-detail" stroke-width="7" />
            <circle cx="36" cy="0" r="5" class="svg-joint"/><circle cx="42" cy="22" r="5" class="svg-joint"/><circle cx="31" cy="43" r="5" class="svg-joint"/>
          </g>
        </g>
      </g>
      <g id="p3Vision" data-depth="foreground" opacity="0">
        <path d="M425 207L824 193" class="svg-cable" /><circle cx="824" cy="193" r="54" class="svg-danger" />
        <text x="622" y="145" class="svg-label">VISUAL SERVO LOCK</text>
      </g>
      <g id="p3Force" data-depth="foreground" opacity="0"><path d="M692 311c55 40 84 37 110 3" class="svg-danger"/><text x="624" y="382" class="svg-muted-text">CONTACT FORCE → FLIGHT DISTURBANCE</text></g>
      <g id="p3Attitude" data-depth="foreground" opacity="0"><path d="M236 154h54M263 138v32M428 154h42" class="svg-safety-line" /><text x="242" y="133" class="svg-ui-micro">ATTITUDE HOLD</text></g>
      <g id="p3CoG" data-depth="foreground" opacity="0"><circle cx="337" cy="208" r="17" class="svg-selection-ring" /><path d="M328 208h18M337 199v18" class="svg-alignment-key" /><text x="350" y="214" class="svg-ui-micro">CoG SHIFT</text></g>
      <g id="p3GraspLock" data-depth="foreground" opacity="0"><path d="M719 251l10 10 20-23" class="svg-safety-line" /><text x="715" y="230" class="svg-ui-micro">GRASP LOCKED</text></g>
    `,
    animate(t) {
      const spinUp = phase(t, .02, .16, easeOut);
      opacity("p3Drone", .24 + .76 * phase(t, 0, .1));
      const assemble = phase(t, .16, .3, easeOut);
      opacity("p3Arm", assemble);
      const takeoff = phase(t, .18, .34);
      const fly = phase(t, .32, .57);
      const lockVision = phase(t, .48, .62);
      const extend = phase(t, .62, .77);
      const grasp = phase(t, .78, .88);
      const recover = phase(t, .88, .98);
      const travelX = 210 * fly;
      const travelY = -42 * takeoff - 24 * Math.sin(fly * Math.PI);
      const attitude = oscillate(t, 1.8 * takeoff * (1 - recover), 3);
      transform("p3Drone", travelX, travelY, attitude, sceneAnchors.aerialCoordination.carrierInterface.x, sceneAnchors.aerialCoordination.carrierInterface.y);
      // p3Arm is a child of p3Drone. It can approach the common interface before lock,
      // then articulation stays rooted at that interface while the aircraft moves.
      transform("p3Arm", 0, 80 * (1 - assemble), -9 * (1 - assemble) - 4 * extend, sceneAnchors.aerialCoordination.carrierInterface.x, sceneAnchors.aerialCoordination.carrierInterface.y);
      opacity("p3Vision", lockVision);
      opacity("p3Attitude", takeoff);
      opacity("p3Force", extend * (1 - recover));
      opacity("p3CoG", grasp);
      opacity("p3GraspLock", grasp);
      transform("p3Object", -18 * grasp, -84 * grasp, 0, 0, 0);
      const rotation = reducedMotion ? 0 : 520 * spinUp * t;
      transform("p3RotorNW", 0, 0, rotation, 160, 108);
      transform("p3RotorNE", 0, 0, -rotation, 518, 108);
      transform("p3RotorSW", 0, 0, -rotation, 160, 309);
      transform("p3RotorSE", 0, 0, rotation, 518, 309);
      ["p3RotorNW", "p3RotorNE", "p3RotorSW", "p3RotorSE"].forEach((id, index) => dashOffset(id, reducedMotion ? 0 : -rotation * (index + 1) * .08));
    }
  },
  humanoidBalance: {
    kicker: "GENERATION 03 · CHAPTER 03 / WHOLE-BODY MODEL",
    title: "全身模型与动态平衡",
    goal: "让头、双臂、手和腿脚进入统一身份、动力学模型与安全协调体系。",
    acceptance: "模块组合受认证约束；自动更新全身模型；任一接口或智能体异常时进入可预测安全状态。",
    duration: 14000,
    status: ["模块接近", "接口锁止", "全身模型重建", "多智能体任务协同"],
    beats: [
      { at: 0, label: "躯干与承载接口待命" },
      { at: .12, label: "头部、上肢与腿部模块接近" },
      { at: .34, label: "接口锁止与身份确认" },
      { at: .55, label: "全身质量、惯量与运动学重建" },
      { at: .72, label: "支撑域与动态平衡校准" },
      { at: .88, label: "多智能体网络同步" },
      { at: .96, label: "全身模型稳定运行" }
    ],
    issues: [
      { icon: "🧍", category: "平衡", title: "换肢体后重建全身平衡", why: "头、手臂、手和腿的变化都会改变质心、惯量、支撑区域与步态稳定性。", solution: "第一代仅允许静态换装；连接后自动重建质心、惯量和关节限制，再逐级开放动作能力。", x: 470, y: 350, time: 86 },
      { icon: "🧩", category: "标准", title: "同接口不代表任意乱插", why: "机械尺寸兼容，不等于电气、载荷、热管理和安全等级兼容。", solution: "建立接口等级、数字认证、组合白名单和自动拒绝机制。", x: 392, y: 213, time: 63 },
      { icon: "🧠", category: "智能", title: "多个智能体必须统一协调", why: "局部智能如果各自优化，可能产生冲突动作、资源竞争或不一致的安全判断。", solution: "使用零件层、载体层、系统层三级控制，并由载体层掌握实时运动仲裁权。", x: 470, y: 246, time: 93 },
      { icon: "🛡️", category: "安全", title: "单点失效不能导致肢体脱落", why: "在人附近工作的机器人必须在掉电、通信断开和锁止传感器故障时保持可控。", solution: "双机械锁、冗余检测、断电保持、降级模式与独立急停链路同时存在。", x: 548, y: 213, time: 72 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="48" y1="458" x2="892" y2="458" class="svg-floor" />
        <text x="58" y="70" class="svg-muted-text">FULL BODY ASSEMBLY · DIGITAL IDENTITY · MULTI-AGENT COORDINATION</text>
        <ellipse cx="470" cy="444" rx="260" ry="16" class="svg-contact-shadow" />
      </g>
      <g id="p4Assembly" data-depth="midground" transform="translate(103 24) scale(.78)">
      <g id="p4Torso">
        <rect x="370" y="180" width="200" height="218" rx="54" class="svg-metal" />
        <path d="M398 235h144M470 195v171" class="svg-detail" opacity=".34" />
        <circle cx="470" cy="287" r="38" class="svg-accent-stroke" /><circle cx="470" cy="287" r="19" class="svg-joint-inner" /><circle cx="470" cy="287" r="8" class="svg-accent" />
        <circle cx="370" cy="242" r="31" class="svg-accent-stroke"/><circle cx="570" cy="242" r="31" class="svg-accent-stroke"/>
        <circle cx="415" cy="398" r="28" class="svg-accent-stroke"/><circle cx="525" cy="398" r="28" class="svg-accent-stroke"/>
      </g>
      ${renderRobotHead({ id: "p4Head", x: 416, y: 72, connectorId: "humanoid-head-neck" })}
      <g id="p4LeftArm">
        ${renderMechanicalJoint({ x: 335, y: 242, radius: 30, type: "shoulder", connectorId: "humanoid-left-shoulder" })}
        <rect x="215" y="224" width="113" height="36" rx="17" class="svg-metal" />
        <path d="M319 256C281 269 244 269 215 253" class="svg-cable-guide" />
        ${renderMechanicalJoint({ x: 205, y: 242, radius: 24, type: "elbow" })}
        <rect x="106" y="226" width="88" height="32" rx="15" class="svg-metal" />
        ${renderMechanicalJoint({ x: 94, y: 242, radius: 18, type: "wrist", connectorId: "humanoid-left-wrist" })}
        ${renderDexterousHand({ id: "p4LeftHand", x: 94, y: 242, scale: .5, direction: -1, connectorId: "humanoid-left-wrist" })}
      </g>
      <g id="p4RightArm">
        ${renderMechanicalJoint({ x: 605, y: 242, radius: 30, type: "shoulder", connectorId: "humanoid-right-shoulder" })}
        <rect x="612" y="224" width="113" height="36" rx="17" class="svg-metal" />
        <path d="M621 256C659 269 696 269 725 253" class="svg-cable-guide" />
        ${renderMechanicalJoint({ x: 735, y: 242, radius: 24, type: "elbow" })}
        <rect x="746" y="226" width="88" height="32" rx="15" class="svg-metal" />
        ${renderMechanicalJoint({ x: 846, y: 242, radius: 18, type: "wrist", connectorId: "humanoid-right-wrist" })}
        ${renderDexterousHand({ id: "p4RightHand", x: 846, y: 242, scale: .5, connectorId: "humanoid-right-wrist" })}
      </g>
      <g id="p4LeftLeg">
        ${renderLoadBearingJoint({ x: 415, y: 424, radius: 27, connectorId: "humanoid-left-hip" })}
        <rect x="397" y="440" width="38" height="77" rx="18" class="svg-metal" />
        ${renderMechanicalJoint({ x: 416, y: 514, radius: 22, type: "elbow", connectorId: "humanoid-left-knee" })}
        <rect x="400" y="526" width="32" height="18" rx="9" class="svg-metal" />${renderMechanicalJoint({ x: 416, y: 532, radius: 11, type: "wrist", connectorId: "humanoid-left-ankle" })}<path d="M384 537h71" class="svg-detail" stroke-width="9" />
      </g>
      <g id="p4RightLeg">
        ${renderLoadBearingJoint({ x: 525, y: 424, radius: 27, connectorId: "humanoid-right-hip" })}
        <rect x="507" y="440" width="38" height="77" rx="18" class="svg-metal" />
        ${renderMechanicalJoint({ x: 526, y: 514, radius: 22, type: "elbow", connectorId: "humanoid-right-knee" })}
        <rect x="510" y="526" width="32" height="18" rx="9" class="svg-metal" />${renderMechanicalJoint({ x: 526, y: 532, radius: 11, type: "wrist", connectorId: "humanoid-right-ankle" })}<path d="M494 537h71" class="svg-detail" stroke-width="9" />
      </g>
      <g id="p4ModuleLocks" data-depth="foreground" opacity="0"><circle cx="370" cy="242" r="39" class="svg-lock-ring"/><circle cx="570" cy="242" r="39" class="svg-lock-ring"/><circle cx="415" cy="398" r="35" class="svg-lock-ring"/><circle cx="525" cy="398" r="35" class="svg-lock-ring"/></g>
      <g id="p4Network" data-depth="foreground" opacity="0">
        <path d="M470 180v218M370 242h200M415 398h110" class="svg-cable" />
        <text x="605" y="363" class="svg-label">BODY MODEL UPDATED</text>
      </g>
      <g id="p4Balance" data-depth="foreground" opacity="0"><path d="M365 518h210l-52 18H416z" class="svg-balance-zone" /><circle cx="470" cy="410" r="18" class="svg-selection-ring" /><path d="M470 428v94" class="svg-safety-line" /><text x="486" y="447" class="svg-ui-micro">CoG / SUPPORT</text></g>
      <g id="p4Drone" data-depth="background" opacity="0" transform="translate(682 92) scale(.56)">
        <rect x="0" y="36" width="152" height="54" rx="20" class="svg-metal" />
        <path d="M20 42l-58-35M132 42l58-35M20 86l-58 36M132 86l58 36" class="svg-detail" stroke-width="6" />
        <ellipse cx="-52" cy="0" rx="53" ry="10" class="svg-rotor"/><ellipse cx="203" cy="0" rx="53" ry="10" class="svg-rotor"/>
        <ellipse cx="-52" cy="129" rx="53" ry="10" class="svg-rotor"/><ellipse cx="203" cy="129" rx="53" ry="10" class="svg-rotor"/>
      </g>
      </g>
    `,
    animate(t) {
      const approach = phase(t, .12, .34, easeOut);
      const lock = phase(t, .34, .54);
      const model = phase(t, .55, .72);
      const balance = phase(t, .72, .88);
      const network = phase(t, .88, .97);
      const a = approach;
      transform("p4Head", 0, -110 * (1 - a) + 7 * a, 0, 0, 0, "translate(416 72)");
      transform("p4LeftArm", -190 * (1 - a) + 35 * a, 0, 0, sceneAnchors.humanoidBalance.leftShoulder.x, sceneAnchors.humanoidBalance.leftShoulder.y);
      transform("p4RightArm", 190 * (1 - a) - 35 * a, 0, 0, sceneAnchors.humanoidBalance.rightShoulder.x, sceneAnchors.humanoidBalance.rightShoulder.y);
      transform("p4LeftLeg", -80 * (1 - a), 100 * (1 - a) - 26 * a, 0, sceneAnchors.humanoidBalance.leftHip.x, sceneAnchors.humanoidBalance.leftHip.y);
      transform("p4RightLeg", 80 * (1 - a) - a, 100 * (1 - a) - 26 * a, 0, sceneAnchors.humanoidBalance.rightHip.x, sceneAnchors.humanoidBalance.rightHip.y);
      opacity("p4ModuleLocks", lock);
      opacity("p4Network", model);
      opacity("p4Balance", balance);
      opacity("p4Drone", network);
      transform("p4Drone", 0, oscillate(t, 5 * network, 2), 0, 0, 0, "translate(682 92) scale(.56)");
    }
  }
};

function createToolEcosystemChapter() {
  return {
    id: "gen1-tool-ecosystem",
    navLabel: "工具生态",
    duration: 13000,
    kicker: "GENERATION 01 · CHAPTER 02 / TOOL ECOSYSTEM",
    title: "手与工具生态",
    goal: "让同一条机械臂完成夹爪搬运、回站换装、灵巧手自动连接，并进入键盘或控制面板操作。",
    acceptance: "夹爪、灵巧手和专用工具可被工具架定位与识别；换装后自动完成标定、载荷校验、技能加载和权限确认。",
    status: ["夹爪搬运物体", "返回换装站", "夹爪解锁停入工具架", "灵巧手自动连接", "自动标定与技能加载", "灵巧手开始输入"],
    beats: [
      { at: 0, label: "夹爪搬运物体" },
      { at: .16, label: "机械臂返回工具换装站" },
      { at: .35, label: "夹爪对位、解锁并停入工具架" },
      { at: .5, label: "灵巧手接近、捕获与锁止" },
      { at: .68, label: "TCP、重量与权限自动标定" },
      { at: .8, label: "技能包加载完成" },
      { at: .9, label: "灵巧手调整腕部并开始输入" },
      { at: .97, label: "工具生态任务稳定运行" }
    ],
    issues: [
      { icon: "📐", category: "标定", title: "工具中心点自动标定", why: "工具更换后末端坐标 TCP、接触方向和相机外参都会变化，旧轨迹不能直接复用。", solution: "模块身份证提供标称 TCP；通过定位销基准、视觉靶和受控探测完成自动校正。", x: 202, y: 150, time: 72 },
      { icon: "⚖️", category: "载荷", title: "工具重量与负载限制", why: "不同工具会改变手臂的质量、质心、可达范围和加速度上限。", solution: "连接时读取重量、惯量、最大力矩和姿态限制，并将其写入运动规划约束。", x: 202, y: 170, time: 68 },
      { icon: "🧠", category: "软件", title: "技能自动加载", why: "夹爪搬运、灵巧手输入和专用工具操作需要不同的控制策略与失败恢复逻辑。", solution: "按经过认证的模块版本匹配技能包、参数模板和自检流程。", x: 202, y: 190, time: 78 },
      { icon: "🛡️", category: "安全", title: "工具安全权限", why: "安装成功不等于可以执行高力、高速或人员附近的操作。", solution: "系统依据工具类型、载体状态、任务区域和操作等级逐级开放权限。", x: 680, y: 268, time: 84 },
      { icon: "🧰", category: "定位", title: "工具架定位", why: "工具架与腕部接口必须具备重复定位基准，才能保证卸载和取用可靠。", solution: "工具架使用锥面、视觉标记和到位传感器确认工具停放与取用位置。", x: 733, y: 263, time: 48 },
      { icon: "🧼", category: "可靠性", title: "接口磨损与污染", why: "重复换装会带来触点磨损、灰尘、液体和异物，从而影响供电、数据与锁止。", solution: "监测插拔次数、接触电阻和锁止状态；在异常时提示清洁、维护或禁止带载连接。", x: 763, y: 353, time: 58 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="46" y1="450" x2="894" y2="450" class="svg-floor" />
        <text x="58" y="68" class="svg-muted-text">TOOL ECOSYSTEM · GRIPPER → RACK → DEXTEROUS HAND → KEYBOARD</text>
        <ellipse cx="344" cy="431" rx="273" ry="15" class="svg-contact-shadow" />
        <ellipse cx="777" cy="420" rx="99" ry="12" class="svg-contact-shadow" />
      </g>
      <g id="g1EcoWorkcell" data-depth="background">
        <rect x="62" y="354" width="430" height="76" rx="23" class="svg-metal" />
        <rect x="96" y="310" width="122" height="43" rx="11" class="svg-metal-soft" />
        <path d="M115 325h84M115 339h61" class="svg-detail" opacity=".35" />
        <rect x="350" y="328" width="109" height="20" rx="7" class="svg-metal-soft" />
        <path d="M362 338h85" class="svg-detail" opacity=".32" />
        <text x="116" y="400" class="svg-muted-text">WORKSTATION</text>
      </g>
      <g id="g1EcoKeyboard" data-depth="background">
        <rect x="265" y="370" width="160" height="38" rx="9" class="svg-metal-soft" />
        <path d="M280 383h130M280 395h130M300 372v34M324 372v34M348 372v34M372 372v34M396 372v34" class="svg-detail" opacity=".38" />
        <text x="287" y="429" class="svg-muted-text">INPUT PANEL</text>
      </g>
      <g id="g1EcoObject" data-depth="foreground">
        <rect x="472" y="312" width="44" height="44" rx="8" class="svg-accent-stroke" />
        <circle cx="494" cy="334" r="7" class="svg-accent" />
      </g>
      <g id="g1EcoArm" data-depth="midground">
        <rect x="138" y="306" width="105" height="46" rx="18" class="svg-metal" />
        ${renderMechanicalJoint({ x: 243, y: 312, radius: 30, type: "shoulder", connectorId: "desktop-arm-shoulder" })}
        <rect x="255" y="244" width="135" height="37" rx="17" transform="rotate(-28 255 244)" class="svg-metal" />
        <path d="M252 298C299 279 340 253 368 242" class="svg-cable-guide" />
        ${renderMechanicalJoint({ x: 379, y: 236, radius: 25, type: "elbow" })}
        <rect x="392" y="228" width="103" height="32" rx="15" transform="rotate(18 392 228)" class="svg-metal" />
        ${renderMechanicalJoint({ x: 493, y: 260, radius: 20, type: "wrist", connectorId: "phase1-wrist-tool" })}
        <path d="M250 291C301 266 365 256 474 256" class="svg-cable" />
      </g>
      <g id="g1EcoGripper" data-depth="foreground">
        <circle cx="0" cy="0" r="20" class="svg-accent-stroke" />
        <path d="M17-10l31-14M19 0l37 2M17 10l29 16" class="svg-detail" stroke-width="7" />
        <circle cx="33" cy="-20" r="4" class="svg-joint" /><circle cx="40" cy="3" r="4" class="svg-joint" /><circle cx="31" cy="24" r="4" class="svg-joint" />
      </g>
      <g id="g1EcoRack" data-depth="midground">
        <rect x="680" y="126" width="194" height="288" rx="22" class="svg-metal-soft" />
        <path d="M680 216h194M680 310h194" class="svg-detail" opacity=".32" />
        <rect x="704" y="144" width="146" height="51" rx="13" class="svg-metal" />
        <rect x="704" y="237" width="146" height="51" rx="13" class="svg-metal" />
        <rect x="704" y="330" width="146" height="51" rx="13" class="svg-metal" />
        <path d="M716 151h122M716 244h122M716 337h122" class="svg-material-highlight" />
        <text x="704" y="404" class="svg-ui-micro" textLength="146" lengthAdjust="spacingAndGlyphs">TOOL CHANGE STATION</text>
        <text x="787" y="178" class="svg-ui-micro">HAND</text>
        <text x="787" y="271" class="svg-ui-micro">GRIPPER</text>
        <text x="775" y="364" class="svg-ui-micro" textLength="66" lengthAdjust="spacingAndGlyphs">AERIAL TOOL</text>
      </g>
      <g id="g1EcoRackGripper" data-depth="foreground" opacity="0">
        <circle cx="733" cy="263" r="17" class="svg-accent-stroke" />
        <path d="M748 255l25-10M750 263l29 1M748 272l23 12" class="svg-detail" stroke-width="5" />
      </g>
      <g id="g1EcoRackLatch" data-depth="foreground" opacity="0">
        <path d="M709 246h20l8 9 14-18M709 276h20l8-9 14 18" class="svg-safety-line" />
        <circle cx="766" cy="263" r="5" class="svg-status-led" />
      </g>
      <g id="g1EcoSpecialTool" data-depth="midground">
        <circle cx="733" cy="356" r="17" class="svg-accent-stroke" />
        <rect x="748" y="343" width="26" height="20" rx="7" class="svg-metal" /><circle cx="763" cy="353" r="5" class="svg-sensor-window" />
        <path d="M774 348h10M774 358h10M755 366l22 12" class="svg-detail" stroke-width="4" />
      </g>
      <g data-depth="foreground">${renderDexterousHand({ id: "g1EcoHand", x: 735, y: 170, scale: .32, direction: -1, connectorId: "phase1-wrist-tool" })}</g>
      <g id="g1EcoHandCapture" data-depth="foreground" opacity="0"><circle cx="680" cy="268" r="34" class="svg-magnetic-field" /><path d="M666 254l14 14-14 14" class="svg-alignment-key" /></g>
      <g id="g1EcoHandLock" data-depth="foreground" opacity="0"><circle cx="680" cy="268" r="25" class="svg-lock-ring" /><circle cx="700" cy="268" r="4" class="svg-status-led" data-channel="safety" /></g>
      <g id="g1EcoCalibration" data-depth="foreground" opacity="0">
        <rect x="80" y="98" width="246" height="104" rx="18" class="svg-technical-card" />
        <text x="102" y="127" class="svg-ui-title" textLength="160" lengthAdjust="spacingAndGlyphs">AUTO CALIBRATION</text>
        <text x="102" y="153" class="svg-ui-copy" textLength="186" lengthAdjust="spacingAndGlyphs">TCP · MASS · LIMITS · PERMIT</text>
        <path d="M102 171h194" class="svg-calibration-line" />
        <text x="102" y="193" class="svg-ui-copy" textLength="190" lengthAdjust="spacingAndGlyphs">SKILL: KEYBOARD INPUT · READY</text>
      </g>
      <g id="g1EcoKeyPress" data-depth="foreground" opacity="0">
        <rect x="302" y="374" width="16" height="11" rx="3" class="svg-key-active" /><rect x="348" y="387" width="16" height="11" rx="3" class="svg-key-active" /><rect x="394" y="374" width="16" height="11" rx="3" class="svg-key-active" />
      </g>
    `,
    animate(t) {
      const carry = phase(t, .02, .14, easeOut);
      const returnToRack = phase(t, .16, .34);
      const dockGripper = phase(t, .35, .47, easeOut);
      const connectHand = phase(t, .5, .66);
      const calibrate = phase(t, .64, .72, easeOut);
      const operate = phase(t, .82, .96);
      const armX = 184 * returnToRack - 175 * operate;
      const armY = -10 * carry + 4 * operate;
      const armRotation = 4 * returnToRack - 5 * operate;
      const wristLocal = rotatePoint(493, 260, 243, 312, armRotation);
      const wrist = { x: wristLocal.x + armX, y: wristLocal.y + armY };
      const gripper = {
        x: wrist.x + (733 - wrist.x) * dockGripper,
        y: wrist.y + (263 - wrist.y) * dockGripper
      };
      transform("g1EcoArm", armX, armY, armRotation, 243, 312);
      transform("g1EcoGripper", gripper.x, gripper.y, armRotation * (1 - dockGripper));
      opacity("g1EcoGripper", 1 - dockGripper);
      opacity("g1EcoRackGripper", dockGripper);
      opacity("g1EcoRackLatch", phase(t, .4, .5));
      const handScale = .32;
      const handDock = { x: 735, y: 170 };
      const handDelta = { x: (wrist.x - handDock.x) * connectHand, y: (wrist.y - handDock.y) * connectHand };
      transform("g1EcoHand", -handDelta.x / handScale, handDelta.y / handScale, -16 * (1 - connectHand) + 6 * operate, 0, 0, "translate(735 170) scale(-.32 .32)");
      opacity("g1EcoHandCapture", phase(t, .51, .58) * (1 - phase(t, .66, .72)));
      opacity("g1EcoHandLock", phase(t, .61, .69) * (1 - phase(t, .8, .86)));
      opacity("g1EcoCalibration", calibrate);
      opacity("g1EcoKeyPress", operate);
      transform("g1EcoHandFinger1", 0, -6 * phase(t, .85, .89), 0, 57, -20);
      transform("g1EcoHandFinger2", 0, 6 * phase(t, .88, .92), 0, 61, -8);
      transform("g1EcoHandFinger3", 0, -6 * phase(t, .91, .95), 0, 62, 5);
      transform("g1EcoHandFinger4", 0, 5 * phase(t, .94, .98), 0, 57, 18);
      transform("g1EcoHandThumb", 0, 4 * operate, 0, 29, 24);
      transform("g1EcoObject", 0, -20 * carry, 0, 494, 334);
    }
  };
}

function createDispatchChapter() {
  return {
    id: "gen1-intelligent-dispatch",
    navLabel: "智能调度",
    duration: 14000,
    kicker: "GENERATION 01 · CHAPTER 04 / INTELLIGENT DISPATCH",
    title: "多模块与智能调度",
    goal: "让桌面机械臂与移动载体机械臂保持各自工作节奏，并把“任务进入、能力筛选、路由分配、执行确认”明确可视化。",
    acceptance: "系统可解释为何 Arm-B / Tool-B 被选中：位置、工具与技能、载荷、健康和安全许可均须通过；Arm-A 保持原任务。",
    status: ["双机械臂在线", "新任务进入队列", "检查位置、能力与负载", "任务分配完成", "技能与状态同步", "无人机节点：研发中 / Offline"],
    beats: [
      { at: 0, label: "桌面机械臂与移动机械臂同时在线" },
      { at: .14, label: "新任务进入任务路由器" },
      { at: .28, label: "筛选 1：位置与工作区匹配" },
      { at: .43, label: "筛选 2：工具与技能兼容" },
      { at: .54, label: "筛选 3：载荷、健康与安全许可" },
      { at: .64, label: "选择 Arm-B / Tool-B" },
      { at: .74, label: "可执行任务包发送与确认" },
      { at: .84, label: "Arm-B 执行取放；Arm-A 保持输入" },
      { at: .94, label: "无人机节点保持研发中 / Offline" }
    ],
    issues: [
      { icon: "🔀", category: "协同", title: "多智能体任务冲突", why: "桌面输入、移动取放和共享通道可能争用同一资源或产生互相干扰的动作。", solution: "系统层做任务级冲突检测，载体层保留实时运动仲裁和避碰权。", x: 470, y: 377, time: 61 },
      { icon: "📦", category: "资源", title: "模块资源调度", why: "空闲不代表可用；调度还要理解位置、工具、载荷、健康状态和任务时限。", solution: "为每个模块维护可用性、能力图谱和当前任务占用，再在约束下分配。", x: 470, y: 256, time: 48 },
      { icon: "🧠", category: "技能", title: "技能兼容", why: "同一任务在不同手、工具或载体上可能需要不同版本的技能与参数。", solution: "按模块身份证、接口等级和技能版本进行匹配，并在执行前加载受认证的参数模板。", x: 470, y: 292, time: 70 },
      { icon: "📡", category: "网络", title: "网络中断", why: "中央调度不可替代本地安全；网络波动不能让机械臂继续执行未知状态的任务。", solution: "模块和载体保留本地状态机，断链后按照任务等级受控暂停、保持或回撤。", x: 790, y: 151, time: 88 },
      { icon: "🛡️", category: "安全", title: "安全优先级", why: "紧急停机、人员接近和载体不稳定必须优先于效率和任务完成率。", solution: "建立从急停、载体安全到任务优先级的分层仲裁，任何上层任务不得绕过。", x: 470, y: 328, time: 76 },
      { icon: "⏸️", category: "任务", title: "任务抢占", why: "高优先级任务到达时，正在执行的任务必须能停在可恢复且安全的检查点。", solution: "把技能拆分为可中断状态，保存末端、工具和载体状态后再重新分配。", x: 470, y: 396, time: 82 },
      { icon: "📍", category: "状态", title: "模块位置与可用性", why: "系统若不知道工具实际在哪个载体、是否锁止或是否被维护，就可能给出错误分配。", solution: "通过接口身份、锁止传感器、载体定位和健康心跳持续更新模块数字台账。", x: 174, y: 242, time: 38 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="46" y1="450" x2="894" y2="450" class="svg-floor" />
        <text x="58" y="68" class="svg-muted-text">MODULE OS · DESKTOP ARM-A + MOBILE ARM-B · SAFE TASK ORCHESTRATION</text>
        <ellipse cx="173" cy="426" rx="126" ry="14" class="svg-contact-shadow" /><ellipse cx="759" cy="426" rx="121" ry="14" class="svg-contact-shadow" />
      </g>
      <g id="g1DispatchDesktop" data-depth="midground">
        <rect x="54" y="224" width="246" height="199" rx="23" class="svg-metal-soft" opacity=".72" />
        <text x="76" y="202" class="svg-ui-title" textLength="172" lengthAdjust="spacingAndGlyphs">ARM-A · DESKTOP STATION</text>
        <text x="76" y="218" class="svg-ui-micro" textLength="174" lengthAdjust="spacingAndGlyphs">HAND-A · KEEP DOCUMENT INPUT</text>
        <rect x="54" y="346" width="246" height="77" rx="22" class="svg-metal" />
        <rect x="90" y="266" width="112" height="72" rx="14" class="svg-metal-soft" />
        <path d="M109 293h74M109 308h58" class="svg-detail" opacity=".4" />
        <rect x="104" y="353" width="111" height="29" rx="8" class="svg-metal-soft" />
        <path d="M114 364h91M126 353v29M148 353v29M170 353v29M192 353v29" class="svg-detail" opacity=".35" />
        <circle cx="232" cy="326" r="25" class="svg-accent-stroke" /><circle cx="232" cy="326" r="12" class="svg-joint-inner" />
        <rect x="238" y="292" width="63" height="27" rx="12" transform="rotate(-24 238 292)" class="svg-metal" />
        <g transform="translate(296 280)"><circle r="19" class="svg-joint" /></g>
        <g id="g1DispatchDesktopHand" transform="translate(309 267)">
          <circle cx="0" cy="0" r="15" class="svg-accent-stroke" /><rect x="12" y="-18" width="28" height="37" rx="9" class="svg-metal" />
          <path d="M35-12l24-8M37-3l27 0M36 7l24 8" class="svg-detail" stroke-width="4" />
        </g>
        <g id="g1DispatchDesktopKeys" opacity="0"><rect x="118" y="356" width="12" height="8" rx="2" class="svg-key-active" /><rect x="151" y="368" width="12" height="8" rx="2" class="svg-key-active" /><rect x="184" y="356" width="12" height="8" rx="2" class="svg-key-active" /></g>
        <g id="g1DispatchDesktopBusy" opacity="0"><rect x="78" y="278" width="126" height="20" rx="8" class="svg-metal" /><text x="90" y="292" class="svg-ui-micro">KEEP CURRENT TASK</text></g>
      </g>
      <g id="g1DispatchMobile" data-depth="midground">
        <rect x="644" y="224" width="232" height="199" rx="23" class="svg-metal-soft" opacity=".72" />
        <text x="665" y="202" class="svg-ui-title" textLength="166" lengthAdjust="spacingAndGlyphs">ARM-B · MOBILE CARRIER</text>
        <text x="665" y="218" class="svg-ui-micro" textLength="158" lengthAdjust="spacingAndGlyphs">TOOL-B · KITCHEN PICK ZONE</text>
        <rect x="650" y="347" width="222" height="68" rx="23" class="svg-metal" />
        <circle cx="690" cy="416" r="17" class="svg-metal-soft" /><circle cx="829" cy="416" r="17" class="svg-metal-soft" />
        <rect x="704" y="279" width="106" height="67" rx="21" class="svg-metal-soft" />
        <circle cx="697" cy="301" r="24" class="svg-accent-stroke" /><circle cx="697" cy="301" r="11" class="svg-joint-inner" />
        <rect x="714" y="268" width="72" height="25" rx="12" transform="rotate(-25 714 268)" class="svg-metal" />
        <g transform="translate(779 253)"><circle r="18" class="svg-joint" /></g>
        <g id="g1DispatchMobileTool" transform="translate(794 246)">
          <circle cx="0" cy="0" r="15" class="svg-accent-stroke" /><path d="M13-8l26-12M15 0l30 1M13 8l24 14" class="svg-detail" stroke-width="5" />
        </g>
        <g id="g1DispatchMobileCandidate" opacity="0"><rect x="664" y="278" width="138" height="20" rx="8" class="svg-accent-stroke" /><text x="676" y="292" class="svg-ui-micro">CANDIDATE: TOOL-B</text></g>
        <g id="g1DispatchSelectedNode" opacity="0"><circle cx="697" cy="301" r="39" class="svg-selection-ring" /><text x="715" y="324" class="svg-ui-micro">SELECTED</text></g>
      </g>
      <g id="g1DispatchObject" data-depth="foreground">
        <rect x="845" y="254" width="32" height="33" rx="6" class="svg-accent-stroke" />
        <circle cx="861" cy="270" r="5" class="svg-accent" />
      </g>
      <g id="g1DispatchPanel" data-depth="foreground">
        <rect x="321" y="106" width="298" height="302" rx="24" class="svg-technical-card" />
        <rect x="342" y="126" width="256" height="40" rx="11" class="svg-metal" />
        <text x="366" y="152" class="svg-ui-title" textLength="204" lengthAdjust="spacingAndGlyphs">TASK ROUTER · DECISION TRACE</text>
        <path d="M343 172h254" class="svg-material-highlight" />
        <g id="g1DispatchIdle"><text x="378" y="197" class="svg-ui-copy" textLength="182" lengthAdjust="spacingAndGlyphs">WAITING FOR A NEW TASK</text><path d="M376 211h188" class="svg-dashed" /></g>
        <rect x="342" y="378" width="256" height="19" rx="7" class="svg-metal" />
        <text x="359" y="392" class="svg-ui-micro" textLength="220" lengthAdjust="spacingAndGlyphs">SAFETY ORDER: E-STOP → CARRIER → TASK</text>
      </g>
      <g id="g1DispatchQueue" data-depth="foreground" opacity="0">
        <rect x="342" y="178" width="256" height="48" rx="10" class="svg-accent-stroke" />
        <text x="359" y="198" class="svg-ui-title" textLength="180" lengthAdjust="spacingAndGlyphs">NEW TASK · KITCHEN PICK</text>
        <text x="359" y="215" class="svg-ui-micro" textLength="198" lengthAdjust="spacingAndGlyphs">NEED: TOOL-B · PAYLOAD &lt; 1.2 KG</text>
      </g>
      <g id="g1DispatchCheckPosition" data-depth="foreground" opacity="0"><rect x="342" y="236" width="256" height="27" rx="8" class="svg-metal" /><circle cx="359" cy="250" r="5" class="svg-status-led" data-channel="data" /><text x="374" y="254" class="svg-ui-copy" textLength="200" lengthAdjust="spacingAndGlyphs">01 POSITION → ARM-B / KITCHEN ZONE</text></g>
      <g id="g1DispatchCheckSkill" data-depth="foreground" opacity="0"><rect x="342" y="270" width="256" height="27" rx="8" class="svg-metal" /><circle cx="359" cy="284" r="5" class="svg-status-led" data-channel="id" /><text x="374" y="288" class="svg-ui-copy" textLength="200" lengthAdjust="spacingAndGlyphs">02 TOOL + SKILL → TOOL-B / PICK-01</text></g>
      <g id="g1DispatchCheckLoad" data-depth="foreground" opacity="0"><rect x="342" y="304" width="256" height="27" rx="8" class="svg-metal" /><circle cx="359" cy="318" r="5" class="svg-status-led" data-channel="safety" /><text x="374" y="322" class="svg-ui-copy" textLength="200" lengthAdjust="spacingAndGlyphs">03 LOAD + SAFETY → PERMIT PASS</text></g>
      <g id="g1DispatchAssignment" data-depth="foreground" opacity="0">
        <rect x="342" y="342" width="256" height="27" rx="8" class="svg-accent-stroke" />
        <text x="368" y="360" class="svg-ui-title" textLength="204" lengthAdjust="spacingAndGlyphs">ROUTE → ARM-B / TOOL-B</text>
        <path d="M598 354C630 351 660 333 684 309" class="svg-cable" />
      </g>
      <g id="g1DispatchPacket" data-depth="foreground" opacity="0"><circle cx="612" cy="350" r="7" class="svg-data-packet" /><circle cx="630" cy="344" r="5" class="svg-data-packet" /><circle cx="645" cy="338" r="3.5" class="svg-data-packet" /><text x="605" y="375" class="svg-ui-micro">TASK PACKET</text></g>
      <g id="g1DispatchSync" data-depth="foreground" opacity="0">
        <path d="M321 336C305 332 296 322 285 306M619 336C642 331 659 319 678 304" class="svg-cable" />
      </g>
      <g id="g1DispatchStateStrip" data-depth="foreground" opacity="0">
        <rect x="342" y="342" width="256" height="27" rx="8" class="svg-accent-stroke" />
        <circle cx="360" cy="355" r="5" class="svg-status-led" />
        <text x="374" y="360" class="svg-ui-title" textLength="198" lengthAdjust="spacingAndGlyphs">ARM-B CONFIRMED · EXECUTING</text>
      </g>
      <g id="g1DispatchDrone" data-depth="background">
        <rect x="706" y="130" width="158" height="64" rx="16" class="svg-metal-soft" />
        <path d="M737 159l-19-11M772 159l20-11M737 171l-19 11M772 171l20 11" class="svg-detail" stroke-width="4" opacity=".5" />
        <rect x="739" y="153" width="31" height="23" rx="8" class="svg-metal" opacity=".6" />
        <text x="795" y="157" class="svg-ui-micro">AERIAL NODE</text>
        <text x="795" y="177" class="svg-ui-micro">R&D / OFFLINE</text>
      </g>
    `,
    animate(t) {
      const online = phase(t, 0, .1, easeOut);
      const taskQueued = phase(t, .14, .25, easeOut);
      const positionCheck = phase(t, .28, .39, easeOut);
      const skillCheck = phase(t, .42, .51, easeOut);
      const loadCheck = phase(t, .54, .62, easeOut);
      const assignment = phase(t, .64, .72, easeOut);
      const packet = phase(t, .74, .82, easeOut);
      const executing = phase(t, .84, .96);
      opacity("g1DispatchDesktop", .78 + .22 * online);
      opacity("g1DispatchMobile", .78 + .22 * online);
      transform("g1DispatchDesktopHand", 0, -3 * oscillate(t, .8 + .4 * online, 5), 0, 309, 267, "translate(309 267)");
      opacity("g1DispatchDesktopKeys", .48 + .52 * online);
      opacity("g1DispatchDesktopBusy", positionCheck);
      opacity("g1DispatchMobileCandidate", positionCheck);
      opacity("g1DispatchIdle", 1 - taskQueued);
      opacity("g1DispatchQueue", taskQueued);
      opacity("g1DispatchCheckPosition", positionCheck);
      opacity("g1DispatchCheckSkill", skillCheck);
      opacity("g1DispatchCheckLoad", loadCheck);
      opacity("g1DispatchSelectedNode", assignment);
      opacity("g1DispatchAssignment", assignment * (1 - executing));
      opacity("g1DispatchPacket", packet * (1 - executing));
      transform("g1DispatchPacket", 74 * packet, -37 * packet, 0, 612, 350);
      opacity("g1DispatchSync", packet);
      opacity("g1DispatchStateStrip", executing);
      opacity("g1DispatchPanel", 1);
      transform("g1DispatchMobileTool", 0, 14 * executing, 0, 794, 246, "translate(794 246)");
      transform("g1DispatchObject", -27 * executing, -27 * executing, 0, 861, 270);
    }
  };
}

function createRoadmapChapter({ id, navLabel, kicker, title, goal, acceptance, carrier, capability, issues, duration = 11000, beats }) {
  const prefix = id.replace(/[^a-z0-9]/gi, "");
  return {
    id,
    navLabel,
    kicker,
    title,
    goal,
    acceptance,
    duration,
    status: ["接口预检", "模块匹配", "能力配置", "章节准备完成"],
    beats: beats || [
      { at: 0, label: "场景建立与接口预检" },
      { at: .16, label: "模块接近与匹配" },
      { at: .38, label: "定位、锁止与安全确认" },
      { at: .58, label: "模型、限制与能力配置" },
      { at: .8, label: "载体低风险自检" },
      { at: .96, label: "章节稳定完成" }
    ],
    issues,
    markup: `
      <line x1="50" y1="438" x2="890" y2="438" class="svg-floor" />
      <text x="58" y="70" class="svg-muted-text">${carrier.toUpperCase()} · SHARED INTERFACE PROTOCOL · FUTURE CHAPTER</text>
      <g id="${prefix}Carrier">
        <rect x="104" y="225" width="248" height="168" rx="38" class="svg-metal" />
        <path d="M138 270h180M228 245v124" class="svg-detail" opacity=".3" />
        <text x="149" y="338" class="svg-label">${carrier.toUpperCase()}</text>
      </g>
      <g id="${prefix}Interface">
        <circle cx="470" cy="287" r="64" class="svg-accent-stroke" /><circle cx="470" cy="287" r="36" class="svg-joint-inner" />
        <path d="M447 287h46M470 264v46" class="svg-detail" />
        <text x="398" y="382" class="svg-muted-text">SMART INTERFACE</text>
      </g>
      <g id="${prefix}Capability">
        <rect x="610" y="178" width="226" height="202" rx="26" class="svg-metal-soft" />
        <path d="M640 236h164M640 282h131M640 328h151" class="svg-detail" opacity=".32" />
        <text x="639" y="216" class="svg-label">${capability.toUpperCase()}</text>
      </g>
      <g id="${prefix}Data" opacity="0">
        <path d="M356 287h50M534 287h66" class="svg-cable" />
        <text x="397" y="166" class="svg-label">MODEL · LIMITS · SAFETY</text>
      </g>
    `,
    animate(t) {
      const approach = easeInOut(clamp((t - 0.16) / 0.58));
      transform(`${prefix}Capability`, -74 * (1 - approach), 0, 0, 0, 0);
      opacity(`${prefix}Data`, clamp((t - 0.65) / 0.15));
    }
  };
}

function createFlightInterfaceChapter() {
  return {
    id: "gen2-lightweight-flight-interface",
    navLabel: "轻量飞行接口",
    duration: 10000,
    kicker: "GENERATION 02 · CHAPTER 01 / LIGHTWEIGHT FLIGHT INTERFACE",
    title: "轻量飞行接口",
    goal: "将通用协议收敛为适合飞行平台的轻量机械、电源、数据和安全接口。",
    acceptance: "飞行平台仅认证轻量模块；接口可上报质量、重心、功耗与任务边界。",
    status: ["飞行载体待命", "轻量模块接近", "质量与功耗校验", "飞行接口完成锁止"],
    beats: [
      { at: 0, label: "飞行载体与质量预算待命" }, { at: .16, label: "轻量工具接近接口" }, { at: .36, label: "捕获、定位与自保持锁止" }, { at: .56, label: "质量、功耗与重心校验" }, { at: .76, label: "飞控安全线与身份上线" }, { at: .94, label: "轻量飞行接口已认证" }
    ],
    issues: [
      { icon: "🔋", category: "载荷", title: "飞行接口必须管理重量预算", why: "空中平台对每个模块的质量、功耗和重心变化都十分敏感。", solution: "模块在连接前上报质量、功耗和重心，飞控根据预算决定是否允许接入。", x: 680, y: 181, time: 62 },
      { icon: "🔒", category: "机械", title: "接口要兼顾轻量与断电保持", why: "飞行振动和突发姿态变化不能依赖磁力单独承载。", solution: "以轻量锥面定位和自保持锁止承担载荷，磁力只服务于捕获与找正。", x: 300, y: 289, time: 45 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="48" y1="448" x2="892" y2="448" class="svg-floor" />
        <text x="58" y="70" class="svg-muted-text">LIGHTWEIGHT FLIGHT INTERFACE · MASS / POWER / CoG BUDGET</text>
        <ellipse cx="258" cy="415" rx="220" ry="17" class="svg-contact-shadow" />
      </g>
      <g id="g2fiCarrier" data-depth="midground">
        <rect x="112" y="244" width="290" height="94" rx="33" class="svg-metal" />
        <path d="M145 251l-68-47M369 251l68-47M145 331l-68 47M369 331l68 47" class="svg-detail" stroke-width="6" />
        <ellipse id="g2fiRotorNW" cx="69" cy="197" rx="54" ry="9" class="svg-rotor svg-rotor-active" /><ellipse id="g2fiRotorNE" cx="445" cy="197" rx="54" ry="9" class="svg-rotor svg-rotor-active" />
        <ellipse id="g2fiRotorSW" cx="69" cy="386" rx="54" ry="9" class="svg-rotor svg-rotor-active" /><ellipse id="g2fiRotorSE" cx="445" cy="386" rx="54" ry="9" class="svg-rotor svg-rotor-active" />
        <rect x="212" y="265" width="91" height="21" rx="10" class="svg-sensor-window" />${renderFlightInterface({ x: 257, y: 314, radius: 38, id: "g2fiInterface" })}
        <text x="179" y="374" class="svg-ui-micro">CERTIFIED LIGHTWEIGHT CARRIER</text>
      </g>
      <g id="g2fiTool" data-depth="foreground">
        ${renderFlightInterface({ x: 570, y: 314, radius: 26, id: "g2fiToolInterface" })}<rect x="592" y="299" width="88" height="30" rx="14" class="svg-metal" /><path d="M670 306l34-14M672 315l39 2M670 324l31 16" class="svg-detail" stroke-width="6" />
        <text x="555" y="366" class="svg-ui-micro">LIGHT TOOL / 0.8 kg</text>
      </g>
      <g id="g2fiCapture" data-depth="foreground" opacity="0"><circle cx="257" cy="314" r="57" class="svg-magnetic-field" /><path d="M283 300l17 14-17 14" class="svg-alignment-key" /></g>
      <g id="g2fiLock" data-depth="foreground" opacity="0"><circle cx="257" cy="314" r="48" class="svg-lock-ring" /><circle cx="286" cy="314" r="5" class="svg-status-led" data-channel="safety" /></g>
      <g id="g2fiBudget" data-depth="foreground" opacity="0"><rect x="590" y="120" width="278" height="135" rx="20" class="svg-technical-card" /><text x="614" y="151" class="svg-ui-title">FLIGHT ADMISSION CHECK</text><text x="614" y="181" class="svg-ui-copy">MASS 0.8 / 1.2 kg</text><text x="614" y="204" class="svg-ui-copy">POWER 34 / 90 W · CoG +12 mm</text><path d="M614 225h224" class="svg-power-line" /><circle cx="844" cy="225" r="4" class="svg-status-led" data-channel="power" /></g>
      <g id="g2fiReady" data-depth="foreground" opacity="0"><path d="M214 205l16 16 34-38" class="svg-safety-line" /><text x="250" y="216" class="svg-ui-title">FLIGHT BUS · SAFE</text></g>
    `,
    animate(t) {
      const spin = phase(t, .02, .15, easeOut);
      const approach = phase(t, .16, .34);
      const lock = phase(t, .36, .54);
      const budget = phase(t, .56, .76);
      const ready = phase(t, .78, .94);
      transform("g2fiTool", -313 * approach, 12 * (1 - approach), -6 * (1 - approach), 570, 314);
      opacity("g2fiCapture", phase(t, .26, .4) * (1 - lock));
      opacity("g2fiLock", lock);
      opacity("g2fiBudget", budget);
      opacity("g2fiReady", ready);
      const rotation = reducedMotion ? 0 : 480 * spin * t;
      ["g2fiRotorNW", "g2fiRotorNE", "g2fiRotorSW", "g2fiRotorSE"].forEach((id, index) => { transform(id, 0, 0, rotation * (index % 2 ? -1 : 1), index < 2 ? (index ? 445 : 69) : (index === 2 ? 69 : 445), index < 2 ? 197 : 386); dashOffset(id, reducedMotion ? 0 : -rotation * .06 * (index + 1)); });
    }
  };
}

function createHighAltitudeGraspChapter() {
  return {
    id: "gen2-high-altitude-grasp",
    navLabel: "高处检查与轻量抓取",
    duration: 12000,
    kicker: "GENERATION 02 · CHAPTER 03 / HIGH-ALTITUDE INSPECTION",
    title: "高处检查与轻量抓取",
    goal: "以视觉、轻量末端工具和受控接触完成高处检查与小件抓取。",
    acceptance: "任务在载荷、接触力和失效保护边界内完成；不将完整人形机械臂直接挂载到飞行平台。",
    status: ["高处目标建立", "视觉扫描", "受控接近", "轻量抓取与撤离"],
    beats: [
      { at: 0, label: "高处目标与安全边界建立" }, { at: .14, label: "视觉扫描目标" }, { at: .32, label: "减速接近与伺服锁定" }, { at: .54, label: "轻量末端受控伸出" }, { at: .72, label: "自保持抓取与载荷确认" }, { at: .86, label: "受保护撤离" }, { at: .96, label: "高处任务完成" }
    ],
    issues: [
      { icon: "👁️", category: "感知", title: "高处目标需要持续视觉闭环", why: "平台、机械臂与目标都可能移动，单次识别无法保证接近精度。", solution: "融合惯导、深度相机和末端视觉，持续修正目标位姿与末端路径。", x: 757, y: 180, time: 48 },
      { icon: "🪝", category: "安全", title: "抓取失效需要受控保护", why: "高处作业中的掉落或意外释放会放大风险。", solution: "采用自保持末端、载荷检测、受控释放区和任务级风险边界。", x: 728, y: 252, time: 78 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="48" y1="450" x2="892" y2="450" class="svg-floor" />
        <text x="58" y="70" class="svg-muted-text">HIGH-ALTITUDE INSPECTION · VISION LOCK · PROTECTED RETREAT</text>
        <ellipse cx="440" cy="421" rx="335" ry="15" class="svg-contact-shadow" />
      </g>
      <g id="g2hiTower" data-depth="background"><rect x="750" y="106" width="126" height="334" rx="18" class="svg-metal-soft" /><path d="M750 193h126M750 282h126M750 371h126" class="svg-detail" opacity=".36" /><rect id="g2hiObject" x="790" y="159" width="44" height="44" rx="8" class="svg-accent-stroke" /><circle cx="812" cy="181" r="7" class="svg-accent" /></g>
      <g id="g2hiDrone" data-depth="midground">
        <rect x="128" y="234" width="176" height="62" rx="24" class="svg-metal" /><path d="M148 242l-66-46M284 242l66-46M148 288l-66 46M284 288l66 46" class="svg-detail" stroke-width="6" />
        <ellipse id="g2hiRotorNW" cx="76" cy="190" rx="56" ry="9" class="svg-rotor svg-rotor-active" /><ellipse id="g2hiRotorNE" cx="356" cy="190" rx="56" ry="9" class="svg-rotor svg-rotor-active" /><ellipse id="g2hiRotorSW" cx="76" cy="340" rx="56" ry="9" class="svg-rotor svg-rotor-active" /><ellipse id="g2hiRotorSE" cx="356" cy="340" rx="56" ry="9" class="svg-rotor svg-rotor-active" />
        <rect x="178" y="250" width="74" height="16" rx="8" class="svg-sensor-window" />
        <g id="g2hiTool" data-depth="foreground">
          ${renderFlightInterface({ x: 256, y: 302, radius: 19, id: "g2hiToolInterface" })}
          <rect x="271" y="293" width="110" height="25" rx="12" class="svg-metal" />
          <path d="M372 298l34-13M374 305l39 2M372 312l31 15" class="svg-detail" stroke-width="6" />
        </g>
      </g>
      <g id="g2hiVision" data-depth="foreground" opacity="0"><path d="M242 257L812 181" class="svg-data-line" /><circle cx="812" cy="181" r="60" class="svg-selection-ring" /><text x="558" y="143" class="svg-ui-title">VISION SERVO / LOCK</text></g>
      <g id="g2hiContact" data-depth="foreground" opacity="0"><path d="M697 290c47 31 76 29 107-4" class="svg-danger" /><text x="598" y="372" class="svg-ui-micro">CONTACT FORCE · PROTECTED GRASP</text></g>
      <g id="g2hiRetreat" data-depth="foreground" opacity="0"><path d="M520 390h130" class="svg-safety-line" /><path d="M638 382l14 8-14 8" class="svg-safety-line" /><text x="507" y="414" class="svg-ui-micro">CONTROLLED RETREAT</text></g>
    `,
    animate(t) {
      const scan = phase(t, .14, .3);
      const approach = phase(t, .32, .52);
      const extend = phase(t, .54, .7);
      const grasp = phase(t, .72, .83);
      const retreat = phase(t, .86, .97);
      const travelX = 390 * approach - 110 * retreat;
      const travelY = -38 * approach + 24 * retreat;
      transform("g2hiDrone", travelX, travelY, oscillate(t, 1.5 * approach, 3), 216, 265);
      // The light tool is carried by the aircraft from frame zero. Its operation
      // is an articulated reach about the shared flight-interface anchor.
      transform("g2hiTool", 0, 0, -5 * extend, sceneAnchors.highAltitude.carrierInterface.x, sceneAnchors.highAltitude.carrierInterface.y);
      opacity("g2hiVision", scan);
      opacity("g2hiContact", extend * (1 - retreat));
      opacity("g2hiRetreat", retreat);
      transform("g2hiObject", -24 * grasp - 110 * retreat, -73 * grasp + 24 * retreat, 0, 812, 181);
      const rotation = reducedMotion ? 0 : 500 * t;
      ["g2hiRotorNW", "g2hiRotorNE", "g2hiRotorSW", "g2hiRotorSE"].forEach((id, index) => { const x = index % 2 ? 356 : 76; const y = index < 2 ? 190 : 340; transform(id, 0, 0, rotation * (index % 2 ? -1 : 1), x, y); dashOffset(id, reducedMotion ? 0 : -rotation * .08 * (index + 1)); });
    }
  };
}

function createUpperLimbChapter() {
  return {
    id: "gen3-upper-limb-modularity",
    navLabel: "上肢模块化",
    duration: 11000,
    kicker: "GENERATION 03 · CHAPTER 01 / UPPER-LIMB MODULARITY",
    title: "上肢模块化",
    goal: "将肩、手臂、手和末端工具纳入接口等级、组合认证与安全权限体系。",
    acceptance: "上肢模块完成身份识别、载荷校验和运动学模型装载后才开放动作能力。",
    status: ["躯干接口待命", "上肢模块接近", "承载锁止", "运动学加载与低幅自检"],
    beats: [
      { at: 0, label: "上肢承载接口待命" }, { at: .14, label: "肩、手臂与手模块接近" }, { at: .34, label: "定位键进入与承载锁止" }, { at: .54, label: "身份、载荷与组合认证" }, { at: .72, label: "运动学模型与软限位加载" }, { at: .9, label: "低幅度上肢自检" }, { at: .96, label: "上肢模块化完成" }
    ],
    issues: [
      { icon: "🧩", category: "标准", title: "同接口不代表任意上肢可互换", why: "机械尺寸相同不代表载荷、电气、热管理和安全等级兼容。", solution: "采用接口等级、数字认证和组合白名单，拒绝未认证的装配。", x: 456, y: 268, time: 56 },
      { icon: "🦾", category: "动力学", title: "上肢更换会改变动作边界", why: "不同手臂和工具改变可达范围、惯量和碰撞包络。", solution: "连接后重新加载运动学、惯量和软限位，逐级开放速度与力量。", x: 698, y: 188, time: 82 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="48" y1="448" x2="892" y2="448" class="svg-floor" />
        <text x="58" y="70" class="svg-muted-text">UPPER-LIMB MODULARITY · CERTIFIED SHOULDER / ARM / HAND COMBINATION</text>
        <ellipse cx="560" cy="416" rx="300" ry="16" class="svg-contact-shadow" />
      </g>
      <g id="g3ulTorso" data-depth="midground"><rect x="260" y="202" width="228" height="196" rx="52" class="svg-metal" /><path d="M290 252h168M374 220v147" class="svg-detail" opacity=".35" />${renderMechanicalJoint({ x: 492, y: 246, radius: 43, type: "shoulder", connectorId: "humanoid-right-shoulder" })}</g>
      <g id="g3ulArm" data-depth="foreground">
        ${renderMechanicalJoint({ x: 543, y: 246, radius: 35, type: "shoulder", connectorId: "humanoid-right-shoulder" })}<rect x="570" y="228" width="116" height="37" rx="17" class="svg-metal" /><path d="M577 268C616 284 651 279 684 258" class="svg-cable-guide" />${renderMechanicalJoint({ x: 695, y: 246, radius: 26, type: "elbow" })}<rect x="718" y="231" width="87" height="31" rx="15" class="svg-metal" />${renderMechanicalJoint({ x: 815, y: 246, radius: 20, type: "wrist", connectorId: "humanoid-right-wrist" })}${renderDexterousHand({ id: "g3ulHand", x: 836, y: 246, scale: .46, connectorId: "humanoid-right-wrist" })}
      </g>
      <g id="g3ulCapture" data-depth="foreground" opacity="0"><circle cx="492" cy="246" r="62" class="svg-magnetic-field" /><path d="M514 232l18 14-18 14" class="svg-alignment-key" /></g>
      <g id="g3ulLock" data-depth="foreground" opacity="0"><circle cx="492" cy="246" r="54" class="svg-lock-ring" /><circle cx="524" cy="246" r="5" class="svg-status-led" data-channel="safety" /></g>
      <g id="g3ulModel" data-depth="foreground" opacity="0"><rect x="551" y="105" width="294" height="89" rx="17" class="svg-technical-card" /><text x="574" y="136" class="svg-ui-title">UPPER-LIMB MODEL LOADED</text><text x="574" y="160" class="svg-ui-copy">DOF · LIMITS · PAYLOAD · COLLISION ENVELOPE</text><path d="M574 177h239" class="svg-calibration-line" /></g>
    `,
    animate(t) {
      const approach = phase(t, .14, .32);
      const lock = phase(t, .34, .52);
      const model = phase(t, .54, .74);
      const selfCheck = phase(t, .82, .98);
      // The illustrated shoulder begins to the right of the torso and resolves
      // exactly onto the torso load interface before lock and self-check.
      transform("g3ulArm", -51 * approach, 14 * (1 - approach), -7 * (1 - approach) + oscillate(t, selfCheck * 1.5, 3), sceneAnchors.upperLimb.torsoShoulder.x, sceneAnchors.upperLimb.torsoShoulder.y);
      opacity("g3ulCapture", phase(t, .24, .39) * (1 - lock));
      opacity("g3ulLock", lock);
      opacity("g3ulModel", model);
      transform("g3ulHandFinger1", 0, -5 * selfCheck, 0, 57, -20);
      transform("g3ulHandFinger2", 0, 4 * selfCheck, 0, 61, -8);
    }
  };
}

function createLegInterfaceChapter() {
  return {
    id: "gen3-legs-and-load-interface",
    navLabel: "腿部与承载接口",
    duration: 11000,
    kicker: "GENERATION 03 · CHAPTER 02 / LEGS AND LOAD INTERFACE",
    title: "腿部与承载接口",
    goal: "将髋、膝、踝和足底承载结构接入可验证的模块化接口体系。",
    acceptance: "断电保持、足底受力监测和载荷等级校验完成后，才允许进入动态动作验证。",
    status: ["下肢承载接口待命", "腿部模块对位", "双锁止与足底上线", "支撑域确认"],
    beats: [
      { at: 0, label: "下肢承载接口待命" }, { at: .14, label: "腿部模块安全对位" }, { at: .34, label: "高承载定位与双锁止" }, { at: .54, label: "足底受力与姿态传感上线" }, { at: .72, label: "质量、支撑域与动作权限更新" }, { at: .9, label: "低风险承载确认" }, { at: .96, label: "腿部接口稳定完成" }
    ],
    issues: [
      { icon: "🦿", category: "承载", title: "腿部接口承受复杂冲击", why: "行走时接口同时面对周期载荷、剪切、扭矩和偶发冲击。", solution: "使用机械定位、双锁止和载荷监测，磁力只用于装配捕获。", x: 472, y: 238, time: 52 },
      { icon: "👣", category: "安全", title: "足底状态决定动作权限", why: "支撑状态不明确时开放关节动作会威胁平衡。", solution: "足底受力、锁止状态和姿态估计共同决定可用动作等级。", x: 526, y: 430, time: 82 }
    ],
    markup: `
      <g data-depth="background">
        <line x1="48" y1="448" x2="892" y2="448" class="svg-floor" />
        <text x="58" y="68" class="svg-muted-text">LEGS & LOAD INTERFACE · DOUBLE LOCK · FOOT LOAD VERIFICATION</text>
        <ellipse cx="470" cy="438" rx="166" ry="13" class="svg-contact-shadow" />
      </g>
      <g id="g3legPelvis" data-depth="midground"><rect x="336" y="128" width="268" height="112" rx="38" class="svg-metal" /><path d="M368 184h204M470 145v78" class="svg-detail" opacity=".35" /><circle cx="414" cy="252" r="42" class="svg-accent-stroke" /><circle cx="526" cy="252" r="42" class="svg-accent-stroke" /></g>
      <g id="g3legLeft" data-depth="foreground">${renderLoadBearingJoint({ x: 414, y: 252, radius: 31, connectorId: "humanoid-left-hip" })}<rect x="392" y="276" width="44" height="69" rx="20" class="svg-metal"/><path d="M399 286v46" class="svg-material-highlight"/>${renderMechanicalJoint({ x: 414, y: 351, radius: 25, type: "elbow", connectorId: "humanoid-left-knee" })}<rect x="396" y="370" width="36" height="42" rx="16" class="svg-metal"/>${renderMechanicalJoint({ x: 414, y: 418, radius: 18, type: "wrist", connectorId: "humanoid-left-ankle" })}<path d="M375 432h78" class="svg-detail" stroke-width="10"/></g>
      <g id="g3legRight" data-depth="foreground">${renderLoadBearingJoint({ x: 526, y: 252, radius: 31, connectorId: "humanoid-right-hip" })}<rect x="504" y="276" width="44" height="69" rx="20" class="svg-metal"/><path d="M511 286v46" class="svg-material-highlight"/>${renderMechanicalJoint({ x: 526, y: 351, radius: 25, type: "elbow", connectorId: "humanoid-right-knee" })}<rect x="508" y="370" width="36" height="42" rx="16" class="svg-metal"/>${renderMechanicalJoint({ x: 526, y: 418, radius: 18, type: "wrist", connectorId: "humanoid-right-ankle" })}<path d="M487 432h78" class="svg-detail" stroke-width="10"/></g>
      <g id="g3legCapture" data-depth="foreground" opacity="0"><circle cx="414" cy="252" r="62" class="svg-magnetic-field"/><circle cx="526" cy="252" r="62" class="svg-magnetic-field"/></g>
      <g id="g3legLock" data-depth="foreground" opacity="0"><circle cx="414" cy="252" r="54" class="svg-lock-ring"/><circle cx="526" cy="252" r="54" class="svg-lock-ring"/></g>
      <g id="g3legFootLoad" data-depth="foreground" opacity="0"><path d="M376 441h76M488 441h76" class="svg-safety-line" stroke-width="5"/><text x="612" y="431" class="svg-ui-micro">FOOT LOAD / SUPPORT</text></g>
      <g id="g3legSupport" data-depth="foreground" opacity="0"><path d="M362 443h216l-38 16H400z" class="svg-balance-zone"/><text x="616" y="448" class="svg-ui-title">SUPPORT READY</text></g>
    `,
    animate(t) {
      const approach = phase(t, .14, .32);
      const lock = phase(t, .34, .53);
      const foot = phase(t, .54, .7);
      const support = phase(t, .72, .94);
      transform("g3legLeft", -72 * (1 - approach), 76 * (1 - approach), 0, 414, 252);
      transform("g3legRight", 72 * (1 - approach), 76 * (1 - approach), 0, 526, 252);
      opacity("g3legCapture", phase(t, .24, .39) * (1 - lock));
      opacity("g3legLock", lock);
      opacity("g3legFootLoad", foot);
      opacity("g3legSupport", support);
      transform("g3legPelvis", 0, oscillate(t, support * 1.2, 2), 0, 470, 184);
    }
  };
}

const generations = [
  {
    id: "gen1-limb-platform",
    label: "第一代",
    title: "模块化机械臂平台",
    description: "统一快换接口、一条模块化机械臂、多种手与工具，以及桌面和移动载体之间的模块调度。",
    chapters: [
      { id: "gen1-smart-interface", navLabel: "智能接口", ...sceneLibrary.smartInterface },
      createToolEcosystemChapter(),
      { id: "gen1-arm-migration", navLabel: "整臂迁移", ...sceneLibrary.armMigration },
      createDispatchChapter()
    ]
  },
  {
    id: "gen2-aerial-platform",
    label: "第二代",
    title: "空中操作平台",
    description: "复用接口协议、模块身份证和调度系统，以专用轻量工具进入高处检查与空中操作。",
    chapters: [
      createFlightInterfaceChapter(),
      { id: "gen2-flight-arm-coordination", navLabel: "飞臂协同控制", ...sceneLibrary.aerialCoordination },
      createHighAltitudeGraspChapter()
    ]
  },
  {
    id: "gen3-humanoid-platform",
    label: "第三代",
    title: "模块化人形平台",
    description: "将上肢、腿部与全身模型纳入统一认证、质量惯量重建、动态平衡和安全控制体系。",
    chapters: [
      createUpperLimbChapter(),
      createLegInterfaceChapter(),
      { id: "gen3-whole-body-balance", navLabel: "全身模型与动态平衡", ...sceneLibrary.humanoidBalance }
    ]
  }
];

const cameraPlans = {
  "gen1-smart-interface": [
    { at: 0, x: 470, y: 270, scale: 1, foreground: 1, midground: 1, background: 1 },
    { at: .12, x: 500, y: 252, scale: 1.04, foreground: 1, midground: 1, background: .9 },
    { at: .42, x: 621, y: 229, scale: 1.34, foreground: 1, midground: 1, background: .55 },
    { at: .72, x: 660, y: 205, scale: 1.42, foreground: 1, midground: 1, background: .42 },
    { at: .94, x: 515, y: 243, scale: 1.08, foreground: 1, midground: 1, background: .82 },
    { at: 1, x: 470, y: 270, scale: 1.02, foreground: 1, midground: 1, background: 1 }
  ],
  "gen1-tool-ecosystem": [
    { at: 0, x: 472, y: 273, scale: 1, foreground: 1, midground: 1, background: 1 },
    { at: .16, x: 560, y: 269, scale: 1.1, foreground: 1, midground: 1, background: .86 },
    { at: .48, x: 681, y: 261, scale: 1.34, foreground: 1, midground: 1, background: .52 },
    { at: .68, x: 202, y: 151, scale: 1.38, foreground: 1, midground: 1, background: .48 },
    { at: .86, x: 372, y: 370, scale: 1.28, foreground: 1, midground: 1, background: .66 },
    { at: 1, x: 472, y: 275, scale: 1.03, foreground: 1, midground: 1, background: .95 }
  ],
  "gen1-arm-migration": [
    { at: 0, x: 470, y: 282, scale: 1, foreground: 1, midground: 1, background: 1 },
    { at: .12, x: 250, y: 276, scale: 1.14, foreground: 1, midground: 1, background: .8 },
    { at: .35, x: 194, y: 292, scale: 1.42, foreground: 1, midground: 1, background: .5 },
    { at: .62, x: 515, y: 266, scale: 1.18, foreground: 1, midground: 1, background: .7 },
    { at: .81, x: 705, y: 278, scale: 1.4, foreground: 1, midground: 1, background: .48 },
    { at: 1, x: 493, y: 278, scale: 1.04, foreground: 1, midground: 1, background: .96 }
  ],
  "gen1-intelligent-dispatch": [
    { at: 0, x: 470, y: 274, scale: 1, foreground: 1, midground: 1, background: 1 },
    { at: .14, x: 470, y: 257, scale: 1.2, foreground: 1, midground: 1, background: .72 },
    { at: .54, x: 470, y: 290, scale: 1.38, foreground: 1, midground: 1, background: .46 },
    { at: .72, x: 642, y: 330, scale: 1.26, foreground: 1, midground: 1, background: .58 },
    { at: .86, x: 470, y: 290, scale: 1.06, foreground: 1, midground: 1, background: .94 },
    { at: 1, x: 470, y: 274, scale: 1.02, foreground: 1, midground: 1, background: 1 }
  ],
  "gen2-lightweight-flight-interface": [
    { at: 0, x: 470, y: 286, scale: 1, foreground: 1, midground: 1, background: 1 },
    { at: .16, x: 380, y: 310, scale: 1.17, foreground: 1, midground: 1, background: .78 },
    { at: .42, x: 257, y: 314, scale: 1.42, foreground: 1, midground: 1, background: .5 },
    { at: .62, x: 701, y: 185, scale: 1.35, foreground: 1, midground: 1, background: .5 },
    { at: 1, x: 470, y: 286, scale: 1.03, foreground: 1, midground: 1, background: .98 }
  ],
  "gen2-flight-arm-coordination": [
    { at: 0, x: 530, y: 266, scale: 1.02, foreground: 1, midground: 1, background: 1 },
    { at: .28, x: 355, y: 227, scale: 1.18, foreground: 1, midground: 1, background: .8 },
    { at: .56, x: 598, y: 238, scale: 1.23, foreground: 1, midground: 1, background: .65 },
    { at: .76, x: 716, y: 274, scale: 1.4, foreground: 1, midground: 1, background: .46 },
    { at: 1, x: 520, y: 258, scale: 1.04, foreground: 1, midground: 1, background: .96 }
  ],
  "gen2-high-altitude-grasp": [
    { at: 0, x: 500, y: 267, scale: 1.02, foreground: 1, midground: 1, background: 1 },
    { at: .3, x: 435, y: 244, scale: 1.18, foreground: 1, midground: 1, background: .76 },
    { at: .58, x: 652, y: 232, scale: 1.24, foreground: 1, midground: 1, background: .6 },
    { at: .78, x: 807, y: 190, scale: 1.43, foreground: 1, midground: 1, background: .46 },
    { at: 1, x: 500, y: 267, scale: 1.04, foreground: 1, midground: 1, background: .96 }
  ],
  "gen3-upper-limb-modularity": [
    { at: 0, x: 502, y: 272, scale: 1.04, foreground: 1, midground: 1, background: 1 },
    { at: .3, x: 493, y: 246, scale: 1.42, foreground: 1, midground: 1, background: .48 },
    { at: .62, x: 698, y: 150, scale: 1.35, foreground: 1, midground: 1, background: .5 },
    { at: .9, x: 625, y: 249, scale: 1.12, foreground: 1, midground: 1, background: .82 },
    { at: 1, x: 502, y: 272, scale: 1.03, foreground: 1, midground: 1, background: .98 }
  ],
  "gen3-legs-and-load-interface": [
    { at: 0, x: 470, y: 326, scale: 1.05, foreground: 1, midground: 1, background: 1 },
    { at: .34, x: 470, y: 280, scale: 1.38, foreground: 1, midground: 1, background: .48 },
    { at: .62, x: 470, y: 474, scale: 1.34, foreground: 1, midground: 1, background: .5 },
    { at: .86, x: 470, y: 388, scale: 1.12, foreground: 1, midground: 1, background: .82 },
    { at: 1, x: 470, y: 326, scale: 1.04, foreground: 1, midground: 1, background: .98 }
  ],
  "gen3-whole-body-balance": [
    { at: 0, x: 470, y: 283, scale: 1.04, foreground: 1, midground: 1, background: 1 },
    { at: .32, x: 470, y: 275, scale: 1.2, foreground: 1, midground: 1, background: .72 },
    { at: .62, x: 470, y: 288, scale: 1.35, foreground: 1, midground: 1, background: .48 },
    { at: .82, x: 470, y: 372, scale: 1.2, foreground: 1, midground: 1, background: .68 },
    { at: 1, x: 470, y: 290, scale: 1.05, foreground: 1, midground: 1, background: .98 }
  ]
};

let activeGeneration = 0;
let activeChapter = 0;
let progress = 0;
let playing = false;
let lastTimestamp = null;
let animationFrame = null;
let directorMode = false;
let directorAdvanceAt = null;
let presentationMode = false;
let depthNodes = [];
let presentationCueChapterId = "";

const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
let reducedMotion = Boolean(motionQuery && motionQuery.matches);

function clamp(value) { return Math.max(0, Math.min(1, value)); }
function easeOut(value) { return 1 - Math.pow(1 - value, 3); }
function easeInOut(value) { return value < .5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2; }
function phase(t, start, end, easing = easeInOut) { return easing(clamp((t - start) / (end - start))); }
function oscillate(t, amplitude, cycles = 1) { return reducedMotion ? 0 : amplitude * Math.sin(t * Math.PI * 2 * cycles); }
function opacity(id, value) { const node = $(id); if (node) node.setAttribute("opacity", String(clamp(value))); }
function dashOffset(id, value) { const node = $(id); if (node) node.setAttribute("stroke-dashoffset", String(value)); }
function transform(id, x = 0, y = 0, r = 0, cx = 0, cy = 0, prefix = "") {
  const node = $(id);
  if (!node) return;
  const local = `translate(${x} ${y}) rotate(${r} ${cx} ${cy})`;
  node.setAttribute("transform", prefix ? `${prefix} ${local}` : local);
}

function rotatePoint(x, y, cx, cy, degrees) {
  // Mirrors SVG's rotate(angle cx cy), so a tool anchor can follow the animated wrist exactly.
  const radians = degrees * Math.PI / 180;
  const dx = x - cx;
  const dy = y - cy;
  return {
    x: cx + dx * Math.cos(radians) - dy * Math.sin(radians),
    y: cy + dx * Math.sin(radians) + dy * Math.cos(radians)
  };
}

function interpolateCameraValue(start, end, amount) { return start + (end - start) * easeInOut(amount); }

function getCameraState(chapterId, t) {
  const plan = cameraPlans[chapterId];
  if (!plan || !plan.length) return { x: 470, y: 270, scale: 1, rotation: 0, foreground: 1, midground: 1, background: 1, opacity: 1 };
  const nextIndex = plan.findIndex((frame) => frame.at > t);
  if (nextIndex <= 0) return { rotation: 0, opacity: 1, ...plan[0] };
  if (nextIndex === -1) return { rotation: 0, opacity: 1, ...plan[plan.length - 1] };
  const previous = plan[nextIndex - 1];
  const next = plan[nextIndex];
  const amount = clamp((t - previous.at) / (next.at - previous.at));
  const interpolate = (key, fallback) => interpolateCameraValue(previous[key] ?? fallback, next[key] ?? fallback, amount);
  return {
    x: interpolate("x", 470),
    y: interpolate("y", 270),
    scale: interpolate("scale", 1),
    rotation: interpolate("rotation", 0),
    foreground: interpolate("foreground", 1),
    midground: interpolate("midground", 1),
    background: interpolate("background", 1),
    opacity: interpolate("opacity", 1)
  };
}

function setCamera(x = 470, y = 270, scale = 1, rotation = 0) {
  const layer = $("cameraLayer");
  if (!layer) return;
  layer.setAttribute("transform", `translate(470 270) scale(${scale}) rotate(${rotation}) translate(${-x} ${-y})`);
}

function setSceneOpacity(value = 1) {
  const scene = $("sceneContent");
  if (scene) scene.setAttribute("opacity", String(clamp(value)));
}

function cacheSceneDepthNodes() {
  depthNodes = [...document.querySelectorAll("#sceneContent [data-depth]")];
  depthNodes.forEach((node) => node.setAttribute("data-camera-depth", node.dataset.depth || "midground"));
}

function setFocusDepth(foreground = 1, midground = 1, background = 1) {
  const scene = $("sceneContent");
  if (!scene) return;
  scene.style.setProperty("--scene-foreground-depth", String(.78 + clamp(foreground) * .22));
  scene.style.setProperty("--scene-midground-depth", String(.7 + clamp(midground) * .3));
  scene.style.setProperty("--scene-background-depth", String(.55 + clamp(background) * .45));
  scene.style.setProperty("--scene-background-saturation", String(.65 + clamp(background) * .35));
}

function updateSceneCamera(t) {
  const camera = getCameraState(getActiveChapter().id, t);
  setCamera(camera.x, camera.y, camera.scale, reducedMotion ? 0 : camera.rotation);
  setSceneOpacity(camera.opacity);
  setFocusDepth(camera.foreground, camera.midground, camera.background);
}

function getActiveGeneration() { return generations[activeGeneration]; }
function getActiveChapter() { return getActiveGeneration().chapters[activeChapter]; }

function getActiveBeat(t) {
  const chapter = getActiveChapter();
  const beats = chapter.beats || chapter.status.map((label, index) => ({ at: index / chapter.status.length, label }));
  let activeBeat = beats[0];
  beats.forEach((beat) => { if (t >= beat.at) activeBeat = beat; });
  return activeBeat;
}

function updatePlayControls() {
  $("playButton").textContent = playing ? "❚❚ 暂停" : "▶ 播放";
  $("miniPlay").textContent = playing ? "❚❚" : "▶";
  $("autoDemoButton").setAttribute("aria-pressed", String(directorMode));
  $("autoDemoButton").textContent = directorMode ? "■ 退出自动演示" : "▷ 自动演示";
  $("presentationButton").setAttribute("aria-pressed", String(presentationMode));
  $("presentationButton").textContent = presentationMode ? "× 退出输出" : "▣ 演示输出";
  $("presentationButton").setAttribute("aria-label", presentationMode ? "退出演示输出模式" : "进入演示输出模式");
}

function hidePresentationCue() {
  const cue = $("presentationCue");
  if (!cue) return;
  cue.hidden = true;
  cue.style.removeProperty("--presentation-cue-opacity");
  presentationCueChapterId = "";
}

function updatePresentationCue(t) {
  const cue = $("presentationCue");
  const shouldShow = presentationMode && directorMode && activeGeneration === 0 && t <= .13;
  if (!cue || !shouldShow) {
    if (cue) cue.hidden = true;
    return;
  }

  const chapter = getActiveChapter();
  if (presentationCueChapterId !== chapter.id) {
    $("presentationCueIndex").textContent = `第一代 / 第 ${String(activeChapter + 1).padStart(2, "0")} 章`;
    $("presentationCueTitle").textContent = chapter.title;
    $("presentationCueText").textContent = chapter.goal;
    presentationCueChapterId = chapter.id;
  }

  const cueOpacity = reducedMotion ? 1 : Math.min(phase(t, .012, .032), 1 - phase(t, .085, .13));
  cue.hidden = false;
  cue.style.setProperty("--presentation-cue-opacity", String(cueOpacity));
}

function hideDirectorSummary() { $("directorSummary").hidden = true; }

function showDirectorSummary() {
  hidePresentationCue();
  $("directorSummary").hidden = false;
  $("sceneStatus").textContent = "第一代完整能力总结";
  $("sceneStatusDot").style.background = "var(--success)";
}

function exitDirectorMode() {
  if (!directorMode && directorAdvanceAt === null) return;
  directorMode = false;
  directorAdvanceAt = null;
  hidePresentationCue();
  hideDirectorSummary();
  updatePlayControls();
}

function setPresentationMode(enabled) {
  presentationMode = Boolean(enabled);
  document.documentElement.dataset.presentation = String(presentationMode);
  if (!presentationMode) {
    exitDirectorMode();
    hidePresentationCue();
    stopAnimation();
    updatePlayControls();
    return;
  }
  startDirectorMode();
  requestAnimationFrame(() => $("scenePanel").scrollIntoView({ block: "center", behavior: reducedMotion ? "auto" : "smooth" }));
}

function renderGenerationTabs() {
  const container = $("generationTabs");
  container.innerHTML = "";

  generations.forEach((generation, index) => {
    const button = document.createElement("button");
    const selected = index === activeGeneration;
    button.type = "button";
    button.className = "generation-tab";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(selected));
    button.setAttribute("aria-label", `${generation.label}：${generation.title}`);
    button.tabIndex = selected ? 0 : -1;
    button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><b>${generation.label}</b><small>${generation.title}</small>`;
    button.addEventListener("click", () => {
      exitDirectorMode();
      if (activeGeneration === index) return;
      stopAnimation();
      activeGeneration = index;
      activeChapter = 0;
      renderApp();
    });
    container.appendChild(button);
  });
}

function renderChapterTabs() {
  const generation = getActiveGeneration();
  const container = $("chapterTabs");
  container.innerHTML = "";
  container.style.setProperty("--chapter-count", String(generation.chapters.length));
  container.setAttribute("aria-label", `${generation.label}${generation.title}章节`);

  generation.chapters.forEach((chapter, index) => {
    const button = document.createElement("button");
    const selected = index === activeChapter;
    button.type = "button";
    button.className = "chapter-tab";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(selected));
    button.setAttribute("aria-label", `${generation.label}章节 ${index + 1}：${chapter.navLabel}`);
    button.tabIndex = selected ? 0 : -1;
    button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><b>${chapter.navLabel}</b>`;
    button.addEventListener("click", () => {
      exitDirectorMode();
      if (activeChapter === index) return;
      stopAnimation();
      activeChapter = index;
      renderApp();
    });
    container.appendChild(button);
  });
}

function renderChapter() {
  const generation = getActiveGeneration();
  const chapter = getActiveChapter();
  $("generationKicker").textContent = `${generation.label.toUpperCase()} / PRODUCT PLATFORM`;
  $("generationTitle").textContent = generation.title;
  $("generationDescription").textContent = generation.description;
  $("stageKicker").textContent = chapter.kicker;
  $("stageTitle").textContent = chapter.title;
  $("stageGoal").textContent = chapter.goal;
  $("acceptanceText").textContent = chapter.acceptance;
  $("sceneSvgTitle").textContent = `${generation.title} · ${chapter.title}`;
  $("sceneContent").innerHTML = chapter.markup;
  cacheSceneDepthNodes();
  hidePresentationCue();
  hideDirectorSummary();
  $("issueCount").textContent = `${chapter.issues.length} 个难点`;

  $("issueList").innerHTML = "";
  chapter.issues.forEach((issue, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "issue-button";
    button.innerHTML = `
      <span class="issue-icon" aria-hidden="true">${issue.icon}</span>
      <span><b>${issue.title}</b><small>${issue.category}</small></span>
      <time>${issue.time}%</time>
    `;
    button.addEventListener("click", () => selectIssue(index, true));
    $("issueList").appendChild(button);
  });

  setProgress(0);
  selectIssue(0, false, false);
}

function renderApp() {
  renderGenerationTabs();
  renderChapterTabs();
  renderChapter();
}

function selectIssue(index, jump, showHotspot = jump) {
  const issue = getActiveChapter().issues[index];
  [...$("issueList").children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  $("issueCategory").textContent = issue.category;
  $("issueTitle").textContent = issue.title;
  $("issueWhy").textContent = issue.why;
  $("issueSolution").textContent = issue.solution;
  $("issueTime").textContent = `时间点 ${issue.time}%`;
  if (showHotspot) {
    $("hotspotRing").setAttribute("transform", `translate(${issue.x} ${issue.y})`);
    $("hotspotRing").setAttribute("opacity", "1");
  } else {
    $("hotspotRing").setAttribute("opacity", "0");
  }

  if (jump) {
    exitDirectorMode();
    stopAnimation();
    setProgress(issue.time);
  }
}

function updateStatus(t) {
  const beat = getActiveBeat(t);
  $("sceneStatus").textContent = beat.label;
  $("sceneStatusDot").style.background = t >= .96 ? "var(--success)" : "var(--accent)";
}

function setProgress(value) {
  progress = Math.max(0, Math.min(100, Number(value)));
  $("timeline").value = progress;
  $("timelineValue").textContent = `${Math.round(progress)}%`;
  const t = progress / 100;
  getActiveChapter().animate(t);
  updateSceneCamera(t);
  updateStatus(t);
  updatePresentationCue(t);
}

function frame(timestamp) {
  if (directorAdvanceAt !== null) {
    if (timestamp < directorAdvanceAt) {
      animationFrame = requestAnimationFrame(frame);
      return;
    }
    directorAdvanceAt = null;
    if (activeGeneration === 0 && activeChapter < 3) {
      activeChapter += 1;
      renderApp();
      playing = true;
      lastTimestamp = null;
      updatePlayControls();
      animationFrame = requestAnimationFrame(frame);
      return;
    }
    directorMode = false;
    updatePlayControls();
    showDirectorSummary();
    return;
  }
  if (!playing) return;
  if (lastTimestamp === null) lastTimestamp = timestamp;
  const delta = timestamp - lastTimestamp;
  lastTimestamp = timestamp;
  const duration = getActiveChapter().duration ?? 5200;
  const next = progress + (delta / duration) * 100;
  if (next >= 100) {
    setProgress(100);
    playing = false;
    lastTimestamp = null;
    updatePlayControls();
    if (directorMode) {
      directorAdvanceAt = timestamp + (reducedMotion ? 250 : 850);
      animationFrame = requestAnimationFrame(frame);
    }
    return;
  }
  setProgress(next);
  animationFrame = requestAnimationFrame(frame);
}

function startAnimation() {
  if (progress >= 100) setProgress(0);
  playing = true;
  lastTimestamp = null;
  updatePlayControls();
  animationFrame = requestAnimationFrame(frame);
}

function stopAnimation() {
  playing = false;
  lastTimestamp = null;
  if (animationFrame) cancelAnimationFrame(animationFrame);
  animationFrame = null;
  updatePlayControls();
}

function toggleAnimation() { playing ? stopAnimation() : startAnimation(); }

function startDirectorMode() {
  exitDirectorMode();
  stopAnimation();
  directorMode = true;
  activeGeneration = 0;
  activeChapter = 0;
  renderApp();
  startAnimation();
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("themeToggle").textContent = theme === "light" ? "◑" : "◐";
}

const preferredLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
setTheme(preferredLight ? "light" : "dark");

$("themeToggle").addEventListener("click", () => {
  exitDirectorMode();
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

$("autoDemoButton").addEventListener("click", () => { directorMode ? exitDirectorMode() : startDirectorMode(); });
$("presentationButton").addEventListener("click", () => setPresentationMode(!presentationMode));
$("playButton").addEventListener("click", () => { exitDirectorMode(); toggleAnimation(); });
$("miniPlay").addEventListener("click", () => { exitDirectorMode(); toggleAnimation(); });
$("resetButton").addEventListener("click", () => { exitDirectorMode(); stopAnimation(); setProgress(0); selectIssue(0, false, false); });
$("timeline").addEventListener("input", (event) => { exitDirectorMode(); stopAnimation(); setProgress(event.target.value); });
document.querySelectorAll(".top-nav a, .hero-actions a").forEach((link) => link.addEventListener("click", exitDirectorMode));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && presentationMode) setPresentationMode(false);
});

if (motionQuery) {
  motionQuery.addEventListener("change", (event) => {
    reducedMotion = event.matches;
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
    if (reducedMotion && directorMode) exitDirectorMode();
    setProgress(progress);
  });
}
document.documentElement.dataset.reducedMotion = String(reducedMotion);

renderApp();
updatePlayControls();
