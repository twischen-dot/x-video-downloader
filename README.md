# X Video Downloader

下载 X.com (Twitter) 视频的命令行工具。

## 原理

本工具是对 [yt-dlp](https://github.com/yt-dlp/yt-dlp) 的轻量封装：

1. **yt-dlp** - 核心下载引擎，支持 1000+ 网站的视频解析
2. **Node.js** - 作为 wrapper，简化命令行调用体验

```
用户输入 URL → Node.js 调用 yt-dlp → yt-dlp 解析并下载 → 保存到 ~/Downloads
```

灵感来自 [VidBee](https://github.com/nexmoe/VidBee) 项目。

## 前置条件

- Node.js 18+
- [yt-dlp](https://github.com/yt-dlp/yt-dlp) 已安装并在 PATH 中

```bash
# macOS
brew install yt-dlp

# 或使用 pip
pip install yt-dlp
```

## 安装

```bash
npm install
```

## 使用

```bash
node index.js <X.com视频链接>
```

示例：
```bash
node index.js https://x.com/user/status/123456789
```

视频将保存到 `~/Downloads` 目录。

## 全局安装（可选）

```bash
npm link
xdl https://x.com/user/status/123456789
```
