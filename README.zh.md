# dsh-quote-shortcut

[English](README.md) | 简体中文

按你的界面语言阅读安装与使用说明：
[English](docs/GUIDE.md) · [简体中文](docs/GUIDE.zh.md) · [日本語](docs/GUIDE.ja.md) ·
[Español](docs/GUIDE.es.md) · [Français](docs/GUIDE.fr.md) · [Deutsch](docs/GUIDE.de.md) ·
[Русский](docs/GUIDE.ru.md) · [Português (Brasil)](docs/GUIDE.pt.md)

在 **DeepSeek Harness** 里用快捷键引用选中的回复文本。

DeepSeek Harness 本来就有选中回复文字后的「引用文本」按钮。这个插件把同一个原生动作
带到键盘上：选中文字，按 `Alt+R`，选中的内容就会作为引用插入输入框，不用复制、粘贴
或重新输入。

## 安装

npm 包名是 `dsh-quote-shortcut`。

在 DeepSeek Harness 打开 **插件** 页面，安装 `dsh-quote-shortcut@0.2.0`。如果安装后
客户端部分还没生效，刷新一次页面即可。

本地开发时，把本目录的绝对路径交给插件安装器，不要写 npm 包名。

**升级：** 安装 `0.2.0`；如果新版没有立即生效，刷新一次页面。插件页展示的安装说明会
跟随 DSH 当前界面语言，没有对应语言时回退英文。引用按钮、`Alt+R` 命令和已保存的改键不受影响。

## 使用

1. 在回复里选中文字，确认出现原生的「引用文本」按钮。
2. 按 `Alt+R`。
3. 选中的文字会作为 Markdown 引用进入当前输入框。

| 环境 | 默认快捷键 |
| --- | --- |
| Windows 上的 DeepSeek Harness 桌面版 | `Alt+R` |
| macOS 上的 DeepSeek Harness 桌面版 | `Alt+R` |
| Linux 上的 DeepSeek Harness 桌面版 | `Alt+R` |
| 浏览器 Web 模式 | 不设默认值，可在快捷键设置中自行绑定 |

没有可用的文字选区，或者当前打开了弹窗时，插件不会吞掉快捷键，其他操作照常进行。

## 改键

打开 **设置 → 快捷键**（Windows 上是 `Ctrl+/`），搜索「引用选中文本」或
`quote selection`，选中该命令后录下你喜欢的组合键并关闭设置即可。也可以在这里移除
绑定或恢复默认。

目前快捷键列表里显示的名称固定为「引用选中文本」，搜索英文别名也可以找到它。

## 实现特点

* **复用原生流程**：调用 DSH 自己的引用动作和输入框插入接口，不模拟 Markdown，
  不改输入框 DOM，不读写剪贴板。
* **只在选区可用时生效**：选区消失或输入框拒绝插入时，不会写入任何内容，选区保持原样。
* **纯客户端、无额外依赖**：没有 Host 路由、工具、网络请求、遥测或持久化存储。
* **兼容范围**：声明支持 DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`，在 Windows 桌面版做过
  实机操作验证。macOS / Linux 的默认值使用相同的公开接口，但没有在这两个系统上单独实测。

## 工作原理

更完整的快捷键注册、隐藏选区桥接、生命周期和安全说明见
[`docs/DETAIL.md`](docs/DETAIL.md)。

简述：插件通过 DSH 的快捷键服务注册一个可改键的命令，并在原有的选区动作槽位里挂载
一个不渲染界面的 React 桥接组件。原生「引用文本」动作可用期间，桥接组件持有原生传入的
`readText`、`clearSelection`、`dismiss` 和 `inputActions` 回调。按下 `Alt+R` 时，插件
调用 `inputActions.insertQuote(text)`；只有插入成功，才清除选区并关闭原生浮动按钮。

## 开发

```bash
npm test
npm pack --dry-run
```

测试覆盖快捷键注册、各平台默认值、弹窗放行、桥接组件生命周期、引用插入、插入被拒、
空选区、卸载清理、发布包元数据，以及按 DSH 语言解析的本地化说明。

## 许可证

MIT

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
