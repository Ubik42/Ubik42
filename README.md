<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="沈裕焱：AI 工具管线技术美术、引擎工具与客户端开发者。">
</p>

<p align="center">
  <a href="https://ubik42.github.io/"><strong>个人主页与完整作品集</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Ubik42?tab=repositories">全部公开仓库</a>
  &nbsp;·&nbsp;
  <a href="https://lucasshen2002.artstation.com/">ArtStation</a>
  &nbsp;·&nbsp;
  <a href="https://space.bilibili.com/12367861">哔哩哔哩</a>
</p>

## 你好，我是沈裕焱

**AI 工具管线 TA / Unreal 与引擎工具开发 / 游戏客户端开发。**

我把美术生产经验、引擎能力和软件工程方法做成真正可运行的工具：进入 Maya、Unreal、ComfyUI 等宿主，处理项目环境、资产审计、性能实验、AIGC 回流和批量交付，并为关键过程留下可复查的结果。

我也在持续开发完整的实时系统，包括自研游戏引擎、UE Gameplay、物理实验、性能分析工作流与客户端框架。这里优先展示可以直接阅读源码、查看截图或复现实验的公开项目；更完整的图文、视频和项目背景收录在[个人主页](https://ubik42.github.io/)。

## 代表作品

### 工具管线与 AI 接入

| 项目 | 做的是什么 | 关键实现 |
| --- | --- | --- |
| [美术团队软件、插件与资产统一版本管理器](https://ubik42.github.io/?work=rez-studio-launcher) · [源码](https://github.com/Ubik42/rez-studio-launcher) | 面向 Windows 制作工作站的项目感知 DCC 启动器，统一软件版本、插件方案、Rez 环境和诊断信息 | Rez、Tauri、Python、SQLite、环境解析与启动诊断 |
| [可验证的跨 DCC 美术管线审计 Skill](https://ubik42.github.io/?work=art-pipeline-skill) · [源码](https://github.com/Ubik42/art-pipeline-skill) | 串联供应商目录、Maya 场景和 Unreal 资产检查，默认只读并验证版本、Schema、哈希和零写入证据 | Python、Maya/UE 宿主桥、事务约束、结构化报告 |
| [Unreal 资产批量质量审计工具](https://ubik42.github.io/?work=unreal-asset-batch-auditor) · [源码](https://github.com/Ubik42/unreal-asset-batch-auditor) | 在 UE Editor 内批量检查 Static Mesh 的几何、LOD、碰撞、Lightmap、命名与目录规范 | UE 5.8、C++、Slate、Python、可取消任务与回归报告 |
| [Maya 场景根因调查与运行时诊断工具](https://ubik42.github.io/?work=mayascope) · [源码](https://github.com/Ubik42/MayaScope) | 面向复杂场景定位依赖链、性能退化、环境差异和发布风险，而不是只罗列检查项 | Maya 2025、Python、PySide、图索引、缓存与运行时观测 |
| [Maya 角色绑定与动画工作台](https://ubik42.github.io/?work=mayacraft) · [源码](https://github.com/Ubik42/MayaCraft) | 将绑定、蒙皮、动画与技术调试组织成可组合、可检查的 Maya 工作流 | Maya API 2.0、Python、模块化 Rig 与执行契约 |
| [ComfyUI 生产检查与交付节点](https://ubik42.github.io/?work=comfyui-production-nodes) · [源码](https://github.com/Ubik42/ComfyUI-Production-Nodes) | 在现有工作流前后补齐依赖检查、参数预算、生成收据和 DCC/引擎交付清单 | ComfyUI、Python、工作流校验、来源记录与受限写入 |

### 引擎、客户端与实时技术

| 项目 | 做的是什么 | 关键实现 |
| --- | --- | --- |
| [Noemancer：面向人与 AI 协作的现代高性能自研游戏引擎](https://ubik42.github.io/?work=noemancer) · [源码](https://github.com/Ubik42/Noemancer) | 覆盖现代 PBR、Jolt 物理、ozz 动画、GPU 粒子、音频、C# Gameplay、声明式 UI、资产 Cook/打包和完整编辑器工作流 | C++20、Vulkan/OpenGL、ECS、Editor/Runtime/Player、统一语义数据层 |
| [五英雄多人对战游戏](https://ubik42.github.io/?work=lyra-hero-arena) · [源码](https://github.com/Ubik42/LyraHeroArena) | 在 Lyra 上搭建五英雄、服务器权威能力装配、选人、战斗、死亡、重生和比赛结算 | UE 5.7、C++、GAS、Game Features、PawnData、网络 Gameplay |
| [多角色高负载场景性能优化](https://ubik42.github.io/?work=lyra-performance-lab) · [源码](https://github.com/Ubik42/LyraHeroArena/tree/main/Plugins/PerformanceLab) | 对 AI、寻路、动画/IK LOD、渲染和网络负载进行可复跑的单变量 A/B 实验 | Unreal Insights、CSV Profiler、固定基准、质量守卫与结果聚合 |
| [UE SIGGRAPH 物理实验室](https://ubik42.github.io/?work=siggraph-physics-lab) · [源码](https://github.com/Ubik42/ue5-siggraph-physics-lab) | 将论文中的 GPU 布料、软体、Flow Map、反向设计和物理驱动角色接入真实 UE/Lyra 工作流 | UE 5.4、Chaos、RDG Compute、Physics Control、ALS/Lyra |
| [面向引擎接入的 AIGC 框架](https://ubik42.github.io/?work=artflow-agent) · [源码](https://github.com/Ubik42/ArtFlow-Agent) | 读取 Unreal 场景事实，编译类型化变更计划，协调 ComfyUI、图像与图生 3D 供应方并把结果安全回流候选关卡 | Unreal 5.8、ComfyUI、PydanticAI、候选评价、定向修订与恢复 |
| [共振铸造台：UE × Wwise 物理材质声源与 MIDI 工具](https://ubik42.github.io/?work=resonance-forge) · [源码](https://github.com/Ubik42/resonance-forge) | 把物理材质、声音响应和 MIDI 驱动组织成可调试的 Unreal 编辑器工具链 | UE 5.8、C++、Wwise、Editor Tooling、数据驱动映射 |

## 能力地图

- **工具管线与 TA：** Maya/Unreal 插件、DCC 项目环境、资产标准与交付审计、跨宿主适配、Rez 依赖管理、中文生产工具界面。
- **引擎与客户端：** C++ 引擎模块、UE Gameplay/GAS、网络同步、物理与动画、渲染与 Shader、编辑器扩展、性能实验与问题定位。
- **AI 与 AIGC：** LLM 工具调用、结构化上下文、受约束执行、ComfyUI 工作流、生成资产回流、可恢复任务和确定性工具集成。
- **工程与服务：** C++、Python、C#、TypeScript/React、FastAPI、SQLite、CI、K8s/独立部署、测试与结构化日志。

## 我的开发方法

```text
真实生产问题
  → 明确资产、状态与失败边界
  → 先建立可复现的确定性核心
  → 接入 DCC / 引擎 / 服务
  → 用中文界面呈现真实状态
  → 通过截图、报告、测试和示例工程完成交付
```

我重视工具是否真的能进入宿主、处理真实素材并留下证据，而不仅是做出一个独立前端或演示界面。公开仓库中的 README、测试素材和截图会持续随项目进展更新。

## 联系方式

- 作品集：[ubik42.github.io](https://ubik42.github.io/)
- 邮箱：[lucasshen2002@gmail.com](mailto:lucasshen2002@gmail.com)
- GitHub：[@Ubik42](https://github.com/Ubik42)

<p align="center">
  <strong>技术美术 × 工具管线 × 引擎与客户端 × AI / AIGC</strong><br>
  <sub>沈裕焱 / Lucas Shen</sub>
</p>
