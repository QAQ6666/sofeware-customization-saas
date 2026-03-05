# 软件定制 SaaS（Next.js + Prisma + PostgreSQL + tRPC + Auth.js + shadcn/ui）

这是一个面向「软件定制服务」的 SaaS 项目脚手架，包含：

- 漂亮的营销主页（特效背景）
- Auth.js 登录 + 注册（邮箱密码示例）
- 客户仪表盘（订单查看 + 开发进度）
- 客服系统（订单会话 + 建议提交）
- 实时客服页面（连接状态 + 在线沟通 + 联系方式侧栏）
- 需求意向提交页（表单 + 备注 + 联系方式）
- 需求定制流程页（两步下单 + 预估价格 + 成功弹框）
- 流程进度页（完整软件开发节点 + 节点点击查看占位详情）
- PostgreSQL + Prisma 数据模型
- tRPC 接口通信
- TailwindCSS + shadcn/ui 组件体系

## 启动

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## shadcn/ui

已添加 `components.json`，并内置了以下 shadcn 风格基础组件：
- `Button`
- `Card`
- `Input`
- `Textarea`
- `Badge`
- `Progress`

可继续通过 shadcn CLI 增补 `Dialog`、`Tabs`、`Table` 等组件。

## 推荐扩展

1. 增加管理员后台（客服回复、项目排期、订单状态更新）
2. 接入文件上传（需求文档、原型图、验收文档）
3. WebSocket 推送实时通知（进度更新、客服消息）
4. 接入支付模块（订金、尾款、发票）
