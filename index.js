#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");
const os = require("os");

async function download(url) {
  if (!url) {
    console.log("用法: node index.js <X.com视频链接>");
    console.log("示例: node index.js https://x.com/user/status/123456789");
    process.exit(1);
  }

  if (!url.includes("x.com") && !url.includes("twitter.com")) {
    console.error("错误: 请提供有效的 X.com 或 Twitter 链接");
    process.exit(1);
  }

  const outputDir = path.join(os.homedir(), "Downloads");
  const outputTemplate = path.join(outputDir, "%(title).100s.%(ext)s");

  console.log(`正在下载: ${url}`);
  console.log(`保存到: ${outputDir}\n`);

  const subprocess = spawn("yt-dlp", [
    url,
    "-o", outputTemplate,
    "-f", "best[ext=mp4]/best",
    "--no-playlist",
    "--progress",
  ]);

  subprocess.stdout.on("data", (data) => {
    process.stdout.write(data.toString());
  });

  subprocess.stderr.on("data", (data) => {
    process.stderr.write(data.toString());
  });

  subprocess.on("close", (code) => {
    if (code === 0) {
      console.log("\n下载完成!");
    } else {
      console.error(`\n下载失败，退出码: ${code}`);
      process.exit(1);
    }
  });
}

download(process.argv[2]);
