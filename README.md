# 漫画风动态壁纸 (Comic-Style Wall Dynamic Wallpaper Maker)

一款 Wallpaper Engine 网页壁纸：背景为漫画分格图片墙，水平循环滚动；中央叠加角色立绘。

## 项目结构

```
├── index.html          # 壁纸入口
├── style.css           # 样式 + CSS 滚动动画
├── script.js           # Wallpaper Engine 属性监听
├── project.json        # Wallpaper Engine 项目配置
├── preview.jpg         # 库缩略图
└── assets/
    ├── wall-0.png      # 漫画墙图片（左半部分）
    ├── wall-1.png      # 漫画墙图片（右半部分，与 wall-0 相同用于无缝循环）
    └── character.png   # 角色立绘（PNG 透明背景，需自行放置）
```

## 前置条件

- [Wallpaper Engine](https://store.steampowered.com/app/431960/)（通过 Steam 安装）
- 一张透明 PNG 角色图（需自行放置）
- Node.js（仅在需要重新生成背景图片墙时用到）

## 使用方法

### 1. 放置角色图

将你的角色立绘（透明背景 PNG）放入 `assets/character.png`。

> **注意**：此文件不包含在项目中，需要你自己准备。如果缺失，壁纸会在角色位置显示为空白。

### 2. 导入 Wallpaper Engine

1. 右键点击 Wallpaper Engine 系统托盘图标
2. 点击 "Create Wallpaper"
3. 将 `index.html` 拖拽到 "Create Wallpaper" 按钮上

### 3. 调整设置

在 Wallpaper Engine 编辑器中可调节：

| 属性 | 说明 | 范围 |
|------|------|------|
| Scroll Speed | 背景滚动一圈的秒数 | 5 - 60 秒 |
| Character Scale | 角色缩放比例 | 0.5x - 1.5x |

### 4. 应用为壁纸

点击 "Apply" 即可设为桌面壁纸！

## 自定义背景图片墙

如需更换漫画墙背景，使用 `wall-builder` 工具（在父目录中）：

1. 将漫画/动画截图放入 `../wall-builder/input/`
2. 运行 `cd ../wall-builder && npm run build`
3. 将生成的 `wall-0.png` 和 `wall-1.png` 从 `../wall-builder/output/` 复制到 `assets/`
4. 在 Wallpaper Engine 中重新导入壁纸

> **脚本说明**：`wall-builder` 会自动将输入图片排列为漫画分格样式（白色间隔 + 黑色边框），保留原色，每张图片恰好出现一次。

## 故障排除

| 问题 | 解决方法 |
|------|---------|
| 角色显示为空白 | 确保 `assets/character.png` 存在且为有效的透明 PNG |
| 壁纸未加载 | 检查文件是否齐全：`index.html`、`style.css`、`script.js`、`project.json` 和 `assets/` 文件夹 |
| 背景不滚动 | 确认 `assets/wall-0.png` 和 `assets/wall-1.png` 存在 |
| 图片墙没有分格效果 | 重新运行 `wall-builder`，确保输入了足够数量的图片（建议 10 张以上） |
