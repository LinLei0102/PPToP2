# PPToP2

<img src="favicon2.png?raw=true" width="64">

Incremental game.

Sequel to [Pedro Pascal's Triangle of Prestige](https://asteriskman7.github.io/PedroPascalsTriangleOfPrestige)

[Game Link](https://asteriskman7.github.io/PPToP2)

---

## 简体中文汉化

- 游戏定译：**《佩德罗·帕斯卡声望三角 2》**（简称《声望三角 2》），沿用中文社区对前作的通行译名。
- 汉化依据：[LinLei0102/PPToP2](https://github.com/LinLei0102/PPToP2) 的 `main` 分支，基线 commit `89a436205e193e528cf2f953037b99003832a4fd`（MIT 许可）。
- 选定路线：**路线 B（源码补丁）+ 集中式双语字典渲染层**；`world.js` 的 `LORE` 叙事数据只在渲染层翻译，数据表与所有 ID 保持原样。详见 [docs/汉化方案.md](docs/汉化方案.md) 与 [docs/glossary.md](docs/glossary.md)。

### 运行

直接双击 `index.html` 即可游玩；若浏览器限制本地存储，请在本目录执行：

```bash
python -m http.server 8766
```

然后访问 <http://127.0.0.1:8766/index.html>。首次进入默认简体中文。

### 中英切换

1. 在网格中点击带 ℹ️ 图标的**信息格**（初始位置 `(0,0)`）。
2. 切到 **设置/信息** 标签页。
3. 点击 **切换英文 (English)** / **Switch to Chinese** 按钮，页面会重载并记住偏好（键 `pptop2_lang`）。

英文模式恢复原版全部文案与玩法，不安装翻译器；切换入口是该面板中的普通按钮，不是角落浮动按钮。

### 残局存档

`save/` 目录提供三份文件：

| 文件 | 用途 |
|---|---|
| `endgame-1.0.json` | 残局存档本体（游戏原生 `localStorage.pptop2` 结构，可直接查看） |
| `endgame-1.0-importcode.txt` | 游戏内“导入”对话框可直接粘贴的压缩存档码 |
| `import.html` | 免安装导入页：内联存档，双击即可导入并打开游戏 |

导入前请**先备份现有进度**：进入游戏 → 设置/信息 → 导出，保存文本框里的存档码。导入页只写 `pptop2` 这个存档位，不会碰其他键；需要恢复时在游戏中粘贴旧存档码即可。残局状态：27 条传闻全解锁、T/D 点数拉满、15 类后期单位预置，便于逐项检查后期文案。

### 存档文件导出/导入增强

原版只有“导出/导入”文本框。中文模式在**设置/信息**面板同一区域额外提供 **导出到文件** 与 **从文件导入** 两个按钮，复用游戏原生 `getExportString()` / `importFromString()`，不自行解析存档格式；英文模式不显示这两个按钮，以保证与原版逐字一致。

### 跟版

1. `git fetch upstream && git merge upstream/main`（若未配置远程：`git remote add upstream https://github.com/LinLei0102/PPToP2`）。
2. 比对上游新增/修改的英文文案；更新 `docs/glossary.md` 后重新生成 `i18n.js` 的词条与模板。
3. 重跑浏览器面板巡检与中英往返验证，确认无新增漏译与非展示 token 差异。

`i18n.js` 是独立文件，跟版时通常只需改它；业务源码只在 4 处文案出口加了翻译调用。原版备份与 MD5 基线记录见 `docs/original-md5.txt`。

### 已知限制

- `world.js` 原文件为 cp1252 编码，省略号字节 `0x85` 在 UTF-8 页面里会变成 U+FFFD；字典已做兼容映射，不改动上游文件。
- `Infinity` 已按玩家反馈译为“无限”（仅显示层；存档数值不变）；`T` / `D` / `AM`、`CPU`、`PPTOP`、`Pauahtan`、`Uayeb`、玛雅历日名、升级键 `tr/gr/ls/lz/ts`、公式符号 `min`/`Tnew`/`Dnew`/`dist` 等按术语表保留原文。
- 英文模式仅多出语言切换按钮（必需入口）；其余可见文案与原版逐字一致。
- 致谢页 `attributions.html` 补了 `<meta charset="utf-8">`，否则中文会乱码；作者名、链接、许可文字保持原样。
- 剧情中的英文句子、标牌铭文与引语已译中文；自造词、咒语、玛雅地名保留原文；Ix Chel 藏头句保留英文原文并加注中文语义。

### 验收与许可

详细检查数据与残留白名单见 [docs/验收报告.md](docs/验收报告.md)。本项目沿用上游 MIT 许可，第三方素材与代码来源见 [attributions.html](attributions.html)；LZString 见 `index.js` 内嵌的 MIT 许可声明。汉化部分不额外主张上游代码的著作权。
