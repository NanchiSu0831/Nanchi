# Modular Intelligence Robot Visualizer

模块化智能机器人产品构想的交互式可视化原型。项目采用原生 HTML、CSS、JavaScript 与 SVG，零运行时依赖，可直接本地打开，也可部署到 GitHub Pages。

## 在线版本

- GitHub 仓库：`https://github.com/NanchiSu0831/Nanchi`
- GitHub Pages：`https://nanchisu0831.github.io/Nanchi/`
- 默认分支：`master`

## 当前已经实现

- 三代产品路线、十个章节：
  1. 第一代：模块化机械臂平台（智能接口、工具生态、整臂迁移、智能调度）
  2. 第二代：空中操作平台（轻量飞行接口、飞臂协同控制、高处检查与轻量抓取）
  3. 第三代：模块化人形平台（上肢模块化、腿部与承载接口、全身模型与动态平衡）
- 确定性 SVG 分镜、播放/暂停、重置与时间线拖动
- 难点图标与时间码、画面坐标、圈选高亮联动
- 机器人头部、肩、肘、腕、手指、髋、腿部与接口关节示意
- 无人机旋翼、机架、轻量机械臂、空中抓取与飞行扰动示意
- 十章虚拟摄影机、前中后景构图与统一 Power / Data / Safety / ID / Calibration 状态语言
- 第一代四章导演模式，以及固定 16:9 的 Presentation Mode 输出视图
- 确定性章节标题卡与 `PRESENTATION_DELIVERY.md` 屏幕录制准备说明
- 零件层、载体层、系统层三级智能架构
- 明暗主题、键盘可访问控件与响应式布局
- GitHub Pages 自动部署工作流

## 文件结构

```text
.
├── index.html                    页面结构与产品文案
├── styles.css                   视觉系统、响应式与 SVG 样式
├── app.js                       产品代际数据、SVG 场景、交互、镜头与动画
├── .nojekyll                    GitHub Pages 静态文件标记
├── .github/
│   └── workflows/
│       └── pages.yml            GitHub Pages 自动部署
├── README.md                    项目说明
├── PROJECT_CONTEXT.md           产品构想与关键工程原则
├── PROJECT_STATUS.md            当前实现状态和下一步路线
├── PRESENTATION_DELIVERY.md      16:9 演示输出与录制准备
├── VISUAL_SYSTEM.md             视觉比例、接口、状态与镜头规范
├── CODEX_PROMPT.md              Codex 接管项目的完整提示词
├── DEPLOYMENT.md                本地运行与部署说明
├── serve.sh                     macOS/Linux 本地启动脚本
└── serve.bat                    Windows 本地启动脚本
```

## 本地运行

最简单的方式是直接双击 `index.html`。

为了获得与线上一致的路径行为，推荐启动静态服务器：

### macOS / Linux

```bash
chmod +x serve.sh
./serve.sh
```

### Windows

双击 `serve.bat`，或者在 PowerShell 中执行：

```powershell
.\serve.bat
```

然后访问：

```text
http://localhost:8080
```

也可以直接运行：

```bash
python3 -m http.server 8080
```

## 交给 Codex

将整个文件夹作为 Codex 的工作目录，然后把 `CODEX_PROMPT.md` 的完整内容粘贴给 Codex。该提示词包含当前产品定义、代码架构、已完成范围、下一阶段任务、验收标准和禁止事项。
