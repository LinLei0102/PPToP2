# PPToP2 术语表（唯一权威）

## 一、游戏名定译

- 全称：**佩德罗·帕斯卡声望三角 2**（沿用中文社区对前作的通行译名“佩德罗·帕斯卡声望三角”）
- 简称：**声望三角 2**
- 页面标题：中文模式显示《声望三角 2》，英文模式恢复 `PPToP 2`
- 教程标题 `Pauahtan's Pupils' Trial of Prayer`：帕瓦坦门徒的祈祷试炼
- 胜利弹窗引用的前作名 `Pedro Pascal's Triangle of Prestige`：佩德罗·帕斯卡声望三角（英文模式恢复原名）

## 二、绝对保留原文（不译）

- 存储键与语言标识：`pptop2`、`pptop2_lang`、`zh`、`en`
- 状态类型与 ID：`none`、`enemy`、`spot`、`boss`、`wall`、`merge`、`build`、`info`、`enemyBusiness`、`enemyPrestige`、`enemyCrank`、`enemyLawn`、`enemyAnti`、`enemySnail`、`enemyCheese`、`business`、`prestige`、`crank`、`lawn`、`anti`、`snail`、`spawn`、`path1`、`path2`、`path3`
- DOM ID / class / 资源路径：`gameGrid`、`cellInfoTitle`、`infoContainerLore`、`sprites.png`、`calendar_months.png`、`./attributions.html`、`data-i18n-*`
- 数值缩写与符号：`T`、`D`、`AM`、`e+`、`x`（倍率，如 `x2`）、`%`、`/`、`${...}`、`\n`、`<br>`、`<span>` 等标签
- `Infinity` 是玩家可见的等待时间提示，译作“无限”；只在显示层转换，存档里的 `Infinity` 数值不变
- 第三方/游戏内专有名词（保留原文）：`Tree3`、`Gold & Goblins`、`firefliesalco`、`Pauahtan`、`Uayeb`、`Xibalba`、`KImAloShAnu`、`karESh`、`lunHiral`、`nalokar`、`lankeShInu`、`PPTOP`、`Python`、`Discord`、`Mayan`、`Sigma`、`CPUs`
- 人名（欧洲姓名采用通行中文音译，见下表；数据键与作者前缀不译）：作者前缀 `Unk:` / `Adv:` / `Cul:` / `Ass:` 格式原样保留

## 三、必译统一表

| 英文 | 中文 | 备注 |
|---|---|---|
| Progress | 进度 | 静态 UI |
| Play time | 游玩时间 | 静态 UI |
| Points | 点数 | 静态 UI |
| Enemies | 敌人 | 静态 UI |
| Walls | 墙壁 | 静态 UI |
| SPOT | 聚焦点 | 单位名，复数 SPOTs 同译 |
| BOSS | 首领 | 单位名，复数 BOSSes 同译 |
| MILK | 牛奶 | 牛棚小游戏 |
| FERMENT | 发酵 | 牛棚小游戏 |
| T / D points | T 点 / D 点 | T、D 保留 |
| neighboring enemies | 相邻敌人 | |
| Dist | 距离 | |
| Rem | 剩余 | |
| Current power / Current rate | 当前力量 / 当前速率 | |
| Sacred Round | 神圣轮次 | 祭坛玩法 |
| Harvest / Sacrifice | 收获 / 献祭 | 按钮 |
| merge / Build / Activate | 合并 / 建造 / 激活 | 按钮 |
| Tutorial / Log / Lore / Settings/Info | 教程 / 日志 / 传闻 / 设置/信息 | 标签页 |
| Save / Reset / Export / Import | 保存 / 重置 / 导出 / 导入 | 设置面板按钮 |
| Game Saved | 游戏已保存 | 提示 |
| Yes / No / Close | 是 / 否 / 关闭 | 对话框 |
| Are you sure you want to reset? | 确定要重置吗？ | 对话框 |
| coins / coins/second | 金币 / 金币/秒 | 声望玩法 |
| Tier / Name / Requirement / Amount / Effect | 阶级 / 名称 / 需求 / 数量 / 效果 | 表头 |
| Nanoprestige / Microprestige / Miniprestige | 纳米声望 / 微观声望 / 迷你声望 | 声望阶级 |
| Small / Partial / Full Prestige | 小声望 / 部分声望 / 完全声望 | 声望阶级 |
| Multiprestige / Hyperprestige / Ultraprestige / Final Prestige | 多重声望 / 超声望 / 极声望 / 终极声望 | 声望阶级 |
| Scrap Metal / Scrap / Battery / Crank | 废金属 / 废料 / 电池 / 曲柄 | 曲柄玩法 |
| CPU / CPU Target / Total power | CPU / CPU 目标 / 总功率 | CPU 保留 |
| pwr/s / power / sec | 功率/秒 / 功率/秒 | 单位 |
| Tile Size / Growth Rate / Tick Rate | 格子大小 / 生长速率 /  tick 速率 | 割草机玩法 |
| Grass / Dirt / Weed / Pumpkin / Tree / Fire / Stone / Iron / Diamond / Gold / People | 草地 / 泥土 / 杂草 / 南瓜 / 树木 / 火焰 / 石头 / 铁 / 钻石 / 黄金 / 人群 | 地形名 |
| Lawnmower / Vacuum / Weed Whacker / Harvester / Chainsaw / Wave / Wooden Pickaxe / Stone Pickaxe / Iron Pickaxe / Pan / Terminator | 割草机 / 吸尘器 / 除草机 / 收割机 / 电锯 / 波浪 / 木镐 / 石镐 / 铁镐 / 淘金盘 / 终结者 | 机器名 |
| Mulch / Value Bonus / Growth Bonus | 覆盖物 / 价值加成 / 生长加成 | 割草机转化 |
| All Fields Unlocked / Unlock | 全部地块已解锁 / 解锁 | |
| MAXED | 已满级 | 升级按钮 |
| Infinity | 无限 | 时间/数值提示；英文模式恢复 `Infinity` |
| Buy / Buy 1 / Until 10 / Max All | 购买 / 购买 1 / 直至 10 / 全部满级 | |
| Tickspeed / Dimension / Antimatter / Dimension Boost / Antimatter Galaxies | tick 速度 / 维度 / 反物质 / 维度提升 / 反物质星系 | AM 保留 |
| ADs produce x faster per Tickspeed upgrade | 每级 tick 速度升级使反物质维度产出提升 x 倍 | |
| Requires / Reset your Dimensions | 需求 / 重置你的维度 | |
| Isabel Ramírez / Diego Camazotz / Ellen Ochoa | 伊莎贝尔·拉米雷斯 / 迭戈·卡马佐茨 / 艾伦·奥乔亚 | Lore 作者名 |
| Unknown / Hidden | 未知 / 隐藏 | Lore 作者名 |
| Attributions / Changes / License | 署名 / 修改 / 许可 | 致谢页标签 |
| Inspirations/references | 灵感/参考 | 致谢页 |
| Lore unlocked! / Completed / Reward | 传闻已解锁！/ 已完成 / 奖励 | 日志模板 |

## 四、标点与排版规范

- 译文统一使用**全角冒号**（：）、**全角逗号**（，）、**全角句号**（。）；原文里的半角 `:` 在数字字段（如 `T: 12`）中保留半角以免与占位符模板冲突。
- 术语并列用 `、`，不用 `-` 或 `/`，避免被 ID 掩码误伤。
- 保留原文换行 `\n` 与 `<br>` 的位置与数量；保留 `${...}` 插值、`e+` 数值后缀、`x` 倍率前缀。
- `LORE` 译文保留 `作者前缀 + 半角冒号 + 空格` 四字符头（如 `Adv:`），正文内换行缩进沿用原文。
- 英文可读句子、标牌铭文、错误提示、引语一律译出语义；自造词、咒语、玛雅地名与专名保留原文。藏头句 `I Xpect Continued Hope, Endless Love` 译出语义并括注原文，说明首字母拼作 Ix Chel，避免丢失谜题。
- 带价格的按钮整串 `<名称> - $<价格>` 要整体匹配模板：先译名称（机器名/地块名/速率名），`$` 与数值原样保留；不得只替换“Speed/Size/Rate”等尾部单词。
- 中文模式默认；英文模式恢复全部英文原文，包括游戏名与教程标题。
