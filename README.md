# XXXX工厂 ESD 可视化监控管理系统

依据现场大屏照片还原的 ESD 可视化监控看板首版，使用纯 HTML、CSS 和原生 JavaScript 实现，无构建依赖。

## 首版内容

- 深蓝大屏背景与标题区
- 设备状态汇总：总计 117、正常 100、异常 3、待机 11、离线 3、休息 0
- 四条产线：印刷、锡膏检查、贴片、回流焊、光学自动检查
- 本地 SVG 绘制的产线设备、人工工位与 ESD 监测节点
- 蓝色单人人形标识
- 右下角独立人工工位，带人形图识显示屏与绿色状态灯
- 末端 `1006-1` 位于 `1006-2` 上方、人工工位后侧
- 监测点悬停/点击显示编号、状态、产线、工位、接地电阻
- 点击顶部图例可按状态筛选
- 自适应桌面和手机尺寸，手机竖屏提示切换横屏

## 打开方式

直接双击打开 `index.html` 即可查看，无需安装依赖。

也可以启动任意静态文件服务器：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `index.html` | 看板结构与全部设备矢量图标 |
| `styles.css` | 大屏视觉样式、节点样式与响应式适配 |
| `app.js` | 数据加载、设备布局、悬浮详情与图例筛选 |
| `config.js` | Supabase 连接配置（Project URL、anon / publishable key） |
| `supabase/schema.sql` | Supabase 建表、只读策略与 117 个监测点的种子数据 |

## 数据说明

监测点数据（编号、产线、点位、状态、接地电阻）存放在 Supabase 的 `esd_monitors` 表中，页面打开时通过 Data API 读取；接口地址和 anon / publishable key 填在 `config.js`。

接入步骤：

1. 在 Supabase 新建项目，打开 SQL Editor，执行 `supabase/schema.sql`（建表、开启公开只读策略、写入 117 个监测点）。
2. 把项目的 Project URL 和 anon / publishable key 填入 `config.js`（不要填 service_role key）。
3. 刷新页面，页脚右侧显示「数据来源：Supabase」即表示已改为实时读取。

页面打开后每 `refreshSeconds` 秒（默认 10 秒，可在 `config.js` 中调整，最小 5 秒）自动重新读取一次 Supabase，只有数据发生变化时才重新渲染看板；切回该标签页或网络恢复时会立即刷新。若某次刷新失败，会继续显示上一次成功读取的数据，并在页脚提示「Supabase 刷新失败，显示上次数据」。

未配置 Supabase 或读取失败时，页面自动回退到 `app.js` 内置的演示数据，页脚显示「本地演示数据」，方便离线查看。`uploads/` 为参考截图目录，已加入 `.gitignore`，不会提交到仓库。
