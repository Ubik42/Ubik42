<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="沈裕焱：AI 工具管线技术美术、引擎工具与客户端开发者。">
</p>

<p align="center">
  <a href="https://ubik42.github.io/"><strong>个人主页与完整作品集</strong></a>
  &nbsp;&nbsp;◆&nbsp;&nbsp;
  <a href="https://github.com/Ubik42?tab=repositories">全部公开仓库</a>
  &nbsp;&nbsp;◆&nbsp;&nbsp;
  <a href="https://lucasshen2002.artstation.com/">美术作品</a>
  &nbsp;&nbsp;◆&nbsp;&nbsp;
  <a href="mailto:lucasshen2002@gmail.com">联系邮箱</a>
</p>

<p align="center">
  <strong>AI 工具管线 TA · Unreal / 引擎工具开发 · 游戏客户端开发</strong><br>
  <sub>把美术生产经验、引擎能力和软件工程方法，做成真正可运行、可检查、可交付的工具。</sub>
</p>

## 当前方向

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>工具管线与技术美术</h3>
      <p>进入 Maya、Unreal 等真实宿主，处理项目环境、插件运行时、资产审计、角色流程与批量交付。</p>
    </td>
    <td width="33%" valign="top">
      <h3>引擎与客户端</h3>
      <p>持续开发自研引擎、UE Gameplay、物理与动画实验、性能分析工具和可复现客户端工程。</p>
    </td>
    <td width="33%" valign="top">
      <h3>AI 与 AIGC 接入</h3>
      <p>让模型调用受约束的确定性工具，并把 ComfyUI 与生成资产安全接入 DCC、引擎和团队流程。</p>
    </td>
  </tr>
</table>

## 重点作品

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=noemancer"><img src="./assets/readme/projects/noemancer.webp" width="100%" alt="Noemancer 自研游戏引擎"></a>
      <h3>面向人与 AI 协作的现代高性能自研游戏引擎</h3>
      <p>完整覆盖编辑器、运行时、资产 Cook、独立 Player、PBR 渲染、Jolt 物理、ozz 动画、GPU 粒子、音频、C# Gameplay 与声明式 UI。</p>
      <p><code>C++20</code> <code>D3D12 / Vulkan</code> <code>C#</code> <code>Jolt / ozz</code></p>
      <p><a href="https://ubik42.github.io/?work=noemancer"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/Noemancer">公开源码</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=rez-studio-launcher"><img src="./assets/readme/projects/rez-studio.webp" width="100%" alt="DCC 项目环境与插件启动器"></a>
      <h3>美术团队软件、插件与资产统一版本管理器</h3>
      <p>按项目解析隔离的 Rez 环境，把软件版本、插件方案、工具清单、宿主装载和诊断日志组织成一个清楚的制作工作站入口。</p>
      <p><code>Rez</code> <code>Tauri</code> <code>Python</code> <code>SQLite</code></p>
      <p><a href="https://ubik42.github.io/?work=rez-studio-launcher"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/rez-studio-launcher">公开源码</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=lyra-performance-lab"><img src="./assets/readme/projects/lyra-performance.webp" width="100%" alt="UE 多角色高负载场景性能优化"></a>
      <h3>多角色高负载场景性能优化</h3>
      <p>固定地图、随机种子、镜头、画质和角色负载，对 AI、寻路、动画、渲染与网络进行可复跑的单变量 A/B 实验。</p>
      <p><code>UE 5.7</code> <code>Unreal Insights</code> <code>CSV Profiler</code> <code>Slate</code></p>
      <p><a href="https://ubik42.github.io/?work=lyra-performance-lab"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/LyraHeroArena/tree/main/Plugins/PerformanceLab">公开源码</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=siggraph-physics-lab"><img src="./assets/readme/projects/physics-lab.webp" width="100%" alt="UE SIGGRAPH 物理实验室"></a>
      <h3>UE SIGGRAPH 物理复现实验室</h3>
      <p>将 GPU 布料、软体、Flow Map 流体、反向设计和物理驱动角色等论文思路接入 UE、Chaos、Lyra 与真实引擎资产。</p>
      <p><code>UE 5.4</code> <code>Chaos</code> <code>RDG Compute</code> <code>Physics Control</code></p>
      <p><a href="https://ubik42.github.io/?work=siggraph-physics-lab"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/ue5-siggraph-physics-lab">公开源码</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=artflow-agent"><img src="./assets/readme/projects/artflow.webp" width="100%" alt="面向 Unreal 接入的 AIGC 框架"></a>
      <h3>面向引擎接入的 AIGC 框架</h3>
      <p>读取 Unreal 场景事实，生成类型化变更计划，协调 ComfyUI、图像与图生 3D，并把通过约束验证的结果回流候选关卡。</p>
      <p><code>Unreal 5.8</code> <code>ComfyUI</code> <code>PydanticAI</code> <code>候选评价与恢复</code></p>
      <p><a href="https://ubik42.github.io/?work=artflow-agent"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/ArtFlow-Agent">公开源码</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=art-pipeline-skill"><img src="./assets/readme/projects/art-pipeline-skill.svg" width="100%" alt="可验证的跨 DCC 美术管线审计 Skill"></a>
      <h3>可验证的跨 DCC 美术管线审计 Skill</h3>
      <p>串联供应商目录、Maya 场景与 Unreal 资产检查，复核版本、Schema、输入哈希和零写入证据，并支持故障点恢复。</p>
      <p><code>Maya / Unreal</code> <code>JSON Schema</code> <code>只读审计</code> <code>幂等恢复</code></p>
      <p><a href="https://ubik42.github.io/?work=art-pipeline-skill"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/art-pipeline-skill">公开源码</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=unreal-asset-batch-auditor"><img src="./assets/readme/projects/unreal-auditor.webp" width="100%" alt="Unreal 资产批量质量审计工具"></a>
      <h3>Unreal 资产批量质量审计工具</h3>
      <p>原生中文 Slate 工作台，按项目 Profile 分别审计模型、纹理与材质，并输出可下钻、可追溯的批量验收结论。</p>
      <p><code>UE 5.8</code> <code>C++ / Slate</code> <code>Python</code> <code>回归比较</code></p>
      <p><a href="https://ubik42.github.io/?work=unreal-asset-batch-auditor"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/unreal-asset-batch-auditor">公开源码</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://ubik42.github.io/?work=mayascope"><img src="./assets/readme/projects/mayascope.webp" width="100%" alt="Maya 场景根因调查与运行时诊断工具"></a>
      <h3>Maya 场景根因调查与运行时诊断工具</h3>
      <p>通过场景图谱、根因镜头、依赖谱系和运行时证据，调查复杂场景为什么变慢、变脆弱或在另一台机器上失效。</p>
      <p><code>Maya 2025</code> <code>Python / PySide</code> <code>图索引</code> <code>运行时观测</code></p>
      <p><a href="https://ubik42.github.io/?work=mayascope"><strong>查看完整图文</strong></a> · <a href="https://github.com/Ubik42/MayaScope">公开源码</a></p>
    </td>
  </tr>
</table>

## 更多公开工程

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>工具管线</h3>
      <ul>
        <li><a href="https://ubik42.github.io/?work=mayacraft">Maya 角色绑定与动画工作台</a></li>
        <li><a href="https://ubik42.github.io/?work=comfyui-production-nodes">ComfyUI 生产检查与交付节点</a></li>
        <li><a href="https://ubik42.github.io/?work=maya-garment-preparation">Maya 服装传递与厚度准备工具</a></li>
        <li><a href="https://ubik42.github.io/?work=asset-delivery-organizer">美术资产交付整理工作台</a></li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>引擎与底层</h3>
      <ul>
        <li><a href="https://ubik42.github.io/?work=lyra-hero-arena">五英雄多人对战游戏</a></li>
        <li><a href="https://ubik42.github.io/?work=resonance-forge">UE × Wwise 物理声源与 MIDI 工作台</a></li>
        <li><a href="https://ubik42.github.io/?work=noemancer-software-rasterizer">CPU 软件光栅化实验室</a></li>
        <li><a href="https://ubik42.github.io/?work=tinyhttpd">从 Socket 到 CGI 的轻量 HTTP 服务器</a></li>
      </ul>
    </td>
  </tr>
</table>

## 能力结构

- **工具管线与 TA：** Maya / Unreal 插件、DCC 项目环境、资产标准与交付审计、Rez 依赖管理、跨宿主适配和中文生产工具界面。
- **引擎与客户端：** C++ 引擎模块、UE Gameplay / GAS、网络同步、物理与动画、渲染与 Shader、编辑器扩展和性能实验。
- **AI 与 AIGC：** 结构化上下文、工具调用、受约束执行、ComfyUI 工作流、生成资产回流、可恢复任务与确定性工具集成。
- **工程与服务：** C++、Python、C#、TypeScript / React、FastAPI、SQLite、CI、服务部署、测试与结构化日志。

```text
真实生产问题 → 明确资产与失败边界 → 建立可复现的确定性核心
              → 接入 DCC / 引擎 / 服务 → 用界面、报告、测试和截图完成交付
```

<p align="center">
  <a href="https://ubik42.github.io/"><strong>查看完整中文作品集、项目详情与演示视频</strong></a><br><br>
  <sub>沈裕焱 / Lucas Shen · lucasshen2002@gmail.com</sub>
</p>
