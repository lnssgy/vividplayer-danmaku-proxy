# VividPlayer-Danmaku-Proxy

用于在 Vivid Player 中桥接弹弹play 兼容弹幕 API 的 Cloudflare Worker 示例项目。

## 用途

- 将 Vivid Player 发出的 `/api/v2/*` 请求转发到弹弹play 开放弹幕网络。
- 在 Worker 端保存 AppId / AppSecret，客户端只填写包含随机 token 的代理地址。
- 仅用于个人学习、测试 API 对接与代理转发；不批量抓取或分发弹幕数据。

## 部署

1. 在 Cloudflare 创建 Worker。
2. 将 `src/index.js` 作为 Worker 入口代码部署。
3. 在 Worker 的 Variables and Secrets 中配置：
   - `APP_ID`
   - `APP_SECRET`
   - `TOKEN`（自行生成的随机字符串）
4. 在 Vivid Player 的“添加弹幕 API”中填写：
   - 名称：任意
   - API 地址：`https://<你的 Worker 域名>/<TOKEN>`

注意：不要将 `.dev.vars`、AppSecret 或真实 TOKEN 提交到公开仓库。
