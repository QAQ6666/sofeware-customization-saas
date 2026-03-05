import Link from "next/link";
import { ArrowDown, BookOpenCheck, BriefcaseBusiness, Gauge, MessageCircleMore, MonitorSmartphone, ServerCog, ShieldCheck } from "lucide-react";

import { HeroSection } from "@/components/sections/hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Gauge,
    title: "开发进度实时追踪",
    description: "看板式管理需求拆解、迭代排期、测试与上线，客户可全程透明掌控。"
  },
  {
    icon: MessageCircleMore,
    title: "一体化客服沟通",
    description: "支持订单内实时会话、建议提交、问题工单流转，客服与开发协同响应。"
  },
  {
    icon: ShieldCheck,
    title: "交付与运维保障",
    description: "支持部署上线、备案协助、验收与质保，服务器相关资源按实际配置单独计费。"
  }
];

const workflow = [
  { title: "需求调研", desc: "产品经理 1v1 访谈，梳理业务流程和数据结构。", icon: BriefcaseBusiness },
  { title: "敏捷开发", desc: "双周迭代交付，周报同步 + 在线验收。", icon: Gauge },
  { title: "持续保障", desc: "上线后 SLA 护航、客服工单与版本优化并行。", icon: ShieldCheck }
];

const stacks = ["Java", "Python", "Node.js", "微信小程序", "Web 端", "管理系统"];
const directions = ["企业管理系统", "业务 Web 平台", "微信小程序", "学生作业辅导", "毕业论文辅导"];

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-10 px-6 py-10">
      <header className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 backdrop-blur">
        <p className="text-lg font-semibold">NebulaForge 定制云</p>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="sm">
            <Link href="/signup">注册</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/signin">登录</Link>
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden rounded-3xl border border-white/10">
        <div className="hero-bg min-h-[460px] p-10 md:p-16">
          <div className="max-w-3xl space-y-6">
            <Badge variant="secondary" className="bg-black/30 text-cyan-100 border-cyan-200/40">
              软件定制服务平台
            </Badge>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              覆盖 Java / Python / Node / 小程序 / Web / 管理系统
              <br />聚焦落地交付，<span className="text-cyan-300">不做 AI 方向项目</span>
            </h1>
            <p className="text-base text-slate-200 md:text-lg">
              我们提供从业务咨询、方案设计、开发实施到部署上线的一站式服务，支持学生作业辅导与毕业论文辅导类平台建设，客户可随时查看进度并与专属客服同步。
            </p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/signup">立即注册体验</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/requirements/process">去定制需求</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center text-slate-200">
          <div className="animate-bounce rounded-full border border-white/20 bg-black/30 p-2">
            <ArrowDown className="h-4 w-4" />
          </div>
        </div>
      </section>

      <HeroSection />

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl"><ServerCog className="h-5 w-5 text-cyan-300" />覆盖技术栈</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {stacks.map((item) => (
              <Badge key={item} variant="secondary" className="bg-cyan-400/10 text-cyan-100">{item}</Badge>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl"><MonitorSmartphone className="h-5 w-5 text-purple-300" />业务方向</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {directions.map((item) => (
              <Badge key={item} variant="secondary" className="bg-purple-400/10 text-purple-100">{item}</Badge>
            ))}
          </CardContent>
        </Card>
      </section>

      <section id="workflow" className="space-y-4">
        <h2 className="text-2xl font-semibold">滚动式交付流程</h2>
        <p className="text-slate-300">向下浏览可看到每个阶段的重点，突出软件定制服务的完整链路。</p>
        <div className="grid gap-4 md:grid-cols-3">
          {workflow.map((item, index) => (
            <Card key={item.title} className="scroll-fade" style={{ animationDelay: `${index * 120}ms` }}>
              <CardHeader className="space-y-3">
                <item.icon className="h-8 w-8 text-cyan-300" />
                <CardTitle className="text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-300">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((item) => (
          <Card key={item.title}>
            <CardHeader className="space-y-3">
              <item.icon className="h-8 w-8 text-cyan-300" />
              <CardTitle className="text-xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-300">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-2xl border border-white/10 p-6 text-sm text-slate-300">
        <p className="flex items-center gap-2 font-medium text-slate-100"><BookOpenCheck className="h-4 w-4 text-cyan-300" />定制需求页面访问说明</p>
        <p className="mt-2">定制需求页面需要先登录账号，系统会自动进行登录状态检测，未登录用户将跳转到登录页后再继续填写。</p>
      </section>
    </main>
  );
}
