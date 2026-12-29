# 用快捷键引用选中的回复文本

在 **DeepSeek Harness** 里用键盘快捷键引用选中的回复文本。

DeepSeek Harness 本来就有选中回复文字后的原生引用动作。这个插件把同一个动作带到键盘上：
选中文字，按 `Alt+R`，选中的内容就会作为 Markdown 引用插入当前输入框，不需要复制、粘贴
或重新输入。

## 环境要求

- 带 Web 界面（含桌面版）的 DeepSeek Harness。
- 声明兼容 DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`。

## 安装

1. 打开 DeepSeek Harness 的 **插件** 页面。
2. 安装 bundle `dsh-quote-shortcut@0.2.0`。
3. 如果客户端部分没有立即生效，**刷新一次页面**。

本地开发时，把本目录的绝对路径交给安装器，不要写 npm 包名。

## 使用

1. 在回复里选中文字，让原生的引用动作变为可用。
2. 在 Windows、macOS 或 Linux 的 DeepSeek Harness 桌面版中按 `Alt+R`。
3. 选中的文字会作为 Markdown 引用进入当前输入框。

浏览器 Web 模式不设默认快捷键，请在设置中绑定。没有可用的文字选区，或当前打开了弹窗时，
快捷键不会被拦截，其他操作照常进行。

## 改键

打开 **设置 → 快捷键**（Windows 上是 `Ctrl+/`），搜索 `引用选中文本`、`quote` 或
`quote selection`，选中该命令后录下需要的组合键。也可以在那里移除绑定或恢复默认。

目前命令名称在任意界面语言下都显示为 `引用选中文本`，英文别名仍可用于搜索。

## 说明

- **复用原生流程：** 调用 DSH 自己的引用动作和输入框插入接口，不解析 Markdown，不改输入框
  DOM，也不读写剪贴板。
- **只在选区可用时生效：** 选区消失或输入框拒绝插入时，不会写入任何内容，选区保持原样。
- **纯客户端、自包含：** 没有 Host 路由、额外依赖、网络请求、遥测或持久化存储。
- **已在 Windows 桌面版验证：** macOS 和 Linux 的默认值使用相同的公开接口，但没有在这两个
  系统上单独实测。

快捷键注册、隐藏选区桥接和生命周期说明见
[技术说明](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/docs/DETAIL.md)
和 [中文 README](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/README.zh.md)。
