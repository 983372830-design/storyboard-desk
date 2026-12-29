# 分镜试排台 · Storyboard Desk

**[打开免费试排台](https://983372830-design.github.io/storyboard-desk/)**　·　[下载离线单文件](https://github.com/983372830-design/storyboard-desk/releases/download/v1.0.0/Storyboard-Desk-Free-1.0.html)　·　[看 30 秒短片改稿示例](https://storyboard-desk.feicheng344.chatgpt.site/)　·　[版本对照](#版本对照)

[![调成 11 秒后，3 镜为 4 秒、4 秒、3 秒，共 264 帧](docs/preview.png)](https://983372830-design.github.io/storyboard-desk/)

想在动用显卡之前核对每个镜头的起止时间，或者确认这次到底改了哪一镜？把分镜放进试排台，调整总秒数，立即查看按 24 帧每秒计算的时间线和镜头表。可离线使用，无需登录，无需安装 ComfyUI。

## 一分钟试用

1. 点上方的「打开免费试排台」，或用新版 Chrome、Edge 或 Firefox 打开下载的 HTML。初始示例《一盏春茶》有 3 镜，共 12 秒。
2. 把总秒数改成 11。三镜会依次分到 4、4、3 秒，共 264 帧。点「记为对照」。
3. 只改第 2 行的运镜，再点「只看改动」。确认只显示该镜后，导出镜头表。CSV 导出完整列表，筛选只影响查看。
4. 换成「60 秒灯塔」可看长片排程。若有尚未保存的修改，先点「保存草稿」。草稿扩展名为 JSON，只能用本工具恢复排程，不能当作 ComfyUI 工作流加载。

## 分镜写法

每个非空行表示一个镜头。前三栏分别填画面、动作和运镜，用半角或全角竖线隔开。最后可选加单镜种子。

```text
白瓷杯与青瓷壶置于桌面 | 茶水流入杯中 | 侧面微距固定机位
杯口的细雾飘进侧光 | 竹影缓慢晃动 | 稳稳拉远 | seed=12
```

- 每镜 2–5 秒，总长 2–180 秒，均为整数。每镜先分到相同的整秒数，余下的秒数从第一镜起逐镜加 1 秒。长片可分章节处理。
- 时间范围左闭右开。CSV 的帧编号从 0 开始，结束帧计入本镜。第一镜若占 4 秒，即从第 0 帧到第 95 帧。
- 选择「导入分镜」可以读取 TXT、试排台草稿，或包含单组 `T2MovieInput` 与 `T2MoviePlanner` 的兼容手写分镜 JSON。TXT 不自带总秒数，导入后请核对。每个文件限 3 MB，分镜限 10 万字。
- 工具仅按镜号比较分镜文本、时长和起点。导入文件、载入示例或点击「记为对照」会重置对照基准。删除或调整顺序时要检查后续镜号。
- 计算、对照和导出均在浏览器内完成。不会上传内容、执行节点、生成视频或读取模型和渲染缓存。

## 结合视频工作流

若你使用支持这一格式的 T2Movie 手写分镜工作流，把分镜文本复制到输入框，选手写模式并填写相同的总秒数。主体、画风、模型、画幅与主种子在原工作流里设置。工具只读取兼容 JSON 的时长和手写镜头文本，不负责转换所有版本的工作流。自动分镜、不同节点结构或命名参数不兼容时，请手动复制文本。

相同的文案不能保证渲染缓存可复用。要复用原镜头，请核对生成器自身的缓存条件，保留原始片段，再用低分辨率样片验证。

## 版本对照

[点开《雨后青瓷》互动案例](https://storyboard-desk.feicheng344.chatgpt.site/#try)，试试在同一条 30 秒茶具短片中切换两处修改。第 3 镜从固定微距换成了沿水流下摇，第 6 镜只改了一句字幕。拍摄组要核对的是第 3 镜，剪辑师则需要一份新的字幕时间轴。[查看实际导出的 8 镜审阅页](https://storyboard-desk.feicheng344.chatgpt.site/tea-review.html)。

| 想做的事 | 免费版（本仓库） | 专业版 1.0 |
| --- | --- | --- |
| 排时间 | 24 帧/秒，按总秒数均分 | 6 种整数帧率，逐镜定秒数或帧数，可锁定 |
| 追踪修改 | 按镜号查看改动 | 调换顺序后依然按镜头身份对比，单列重拍复核原因 |
| 看节奏 | 时间线、起止帧 | 文字试排，对照本地参考视频 |
| 交付文件 | CSV 镜头表、JSON 草稿 | Excel 三表、CSV、SRT、分镜 TXT、客户审阅页和 PNG 摘要图 |
| 保存项目 | 离线可用 | 离线可用，能导入免费版草稿，工程保留一份对照稿 |

如果你只需要排时长和导出 CSV，直接使用上方的免费版即可。需要给客户交付或安排补拍时，可看[专业版功能与实物示例](https://zhuankuai.com/o/bread/uRvcsqRzo)。专业版由作者另行提供，人民币 29.90 元一次购买，通过砖块儿下载。两个版本都不生成视频。

## 文件与测试

- `index.html` 是完整工具。直接打开即可使用。
- `tea-12s.csv` 是 12 秒示例的镜头表，`lighthouse-60s.json` 是可导入的 60 秒示例草稿。
- 开发者可在本目录使用 Node.js 运行 `node test.cjs`。测试覆盖分镜语法、时长分配、单镜种子、改动对照、CSV 和兼容性检查。使用工具本身不依赖 Node.js。

## English quick start

[Try it in your browser](https://983372830-design.github.io/storyboard-desk/) or [download the standalone HTML](https://github.com/983372830-design/storyboard-desk/releases/download/v1.0.0/Storyboard-Desk-Free-1.0.html). The interface is in Chinese. Type one shot per line as `scene | action | camera | seed=12`. The seed is optional. At 24 fps, an 11-second sequence with three shots gets 4, 4 and 3 seconds. Set a baseline, edit a line, then compare changes or export the complete CSV. Shot text and imported files are processed locally. No account, model or GPU is required.
