# 洋芋 · AI 内容运营 作品集 Portfolio

> 为投递 **深圳市词元进化计算机系统有限公司 · AI 产品内容运营实习生**（150-200元/天 · 4天/周 · 4个月）岗位制作的高质量作品集网站。

## 📁 文件结构

```
portfolio/
├── index.html         # 主页面（单页应用）
├── css/
│   └── styles.css     # 全部样式
├── js/
│   └── main.js        # 滚动动画 / 计数动画 / 进度条动画
└── README.md          # 本文件
```

## 🚀 快速开始

### 方式一：直接打开
双击 `index.html` 即可在浏览器查看。

### 方式二：本地起一个服务（推荐，避免某些浏览器对本地文件的限制）
```bash
# 进入 portfolio 目录
cd portfolio

# Python 3
python -m http.server 8080

# Node
npx serve .
```

然后访问 `http://localhost:8080`。

## ✏️ 替换为你的真实信息

打开 `index.html`，搜索以下占位符并替换：

| 占位符 | 含义 | 替换为 |
| --- | --- | --- |
| `XX` | 你的花名 / 昵称 | 你的真实名字或笔名 |
| `hi@xx-portfolio.com` | 联系邮箱 | 你的真实邮箱 |
| `@xx.ai.creator` | TikTok / IG 账号 | 你的真实账号（可放 # 占位） |
| `@XX的AI实验室` | 小红书账号 | 你的真实账号 |

## 🎨 4 个 Mock 案例说明

作品集包含 4 个具有完整结构与数据的案例样本，**请面试前替换为真实数据**：

### Case 01 · TikTok 爆款拆解
- **mock 状态**：目标视频为示例
- **如何替换**：找一条你真实拆解过的 TikTok 爆款，替换 5 个拆解因子与复刻公式

### Case 02 · Instagram 90 天冷启
- **mock 状态**：4 张内容卡片 + 数据均为示例
- **如何替换**：用你真实的 IG 账号数据替换，或保留为「个人项目作品」说明

### Case 03 · AIGC 视觉
- **mock 状态**：6 张代表作为 CSS 占位视觉
- **如何替换**：用 Midjourney 跑出真实图，替换 `<div class="aigc-card aigc-card--1">…</div>` 内的 emoji 与文字为 `<img src="...">`

### Case 04 · 30s Storyboard
- **mock 状态**：5 段脚本结构
- **如何替换**：填入你真实的视频脚本

## 💼 投递建议

1. **导出 PDF**（可选）：在 Chrome 打开 → `Ctrl+P` → 保存为 PDF，可作为简历附件。
2. **部署到公网**（推荐）：让 HR 可以直接点开看：
   - **Vercel / Netlify**：把 `portfolio/` 目录拖进去，1 分钟上线
   - **GitHub Pages**：建仓 → push → Settings → Pages
   - **你自己的域名**：上传到任意静态主机
3. **附在 Boss 直聘 / 邮箱投递**的简介里写：
   > "完整作品集：https://your-domain.com"

## 🎯 覆盖的岗位要求

| 岗位要求 | 作品集对应模块 |
| --- | --- |
| 海外社媒内容账号运营 (TikTok/IG) | Case 02 · IG 内容矩阵 |
| 爆款拆解 / hook 拆解 | Case 01 · 5 因子拆解 |
| AIGC 工具（图/视频） | Case 03 · MJ 视觉 + Case 04 · 视频 |
| 强内容 sense / 节奏 / hook | Hero 标语 + About 介绍 |
| 拆解能力 / 公式化方法 | "复刻公式" 模块 |
| 欧美主流平台生态 | 工具栈 / TikTok Creator / Meta Business |
| 英语工作语言 | 全部英文 caption、prompt、hook 范例 |
| CapCut / 剪映 / Pr | 工具栈 + Storyboard 案例 |

## 🛠 技术栈

- 纯 HTML + CSS + JS，零依赖
- Google Fonts（Inter / Noto Serif SC / JetBrains Mono）
- SVG 图表手绘
- IntersectionObserver API 实现滚动动画

## 📝 License

本作品集为个人求职作品，请勿商用。
