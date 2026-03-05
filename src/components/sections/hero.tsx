import { ArrowRight, MessageSquare, Server, Workflow } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 p-10 md:p-16 grid-glow">
      <div className="max-w-3xl space-y-6">
        <Badge variant="secondary" className="w-fit border-cyan-300/40 bg-cyan-400/10 text-cyan-200">
          <Server className="mr-2 h-4 w-4" />
          SaaS 定制开发中台
        </Badge>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          为企业打造专属软件，
          <span className="bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">全流程可视化交付</span>
        </h1>
        <p className="text-slate-300 md:text-lg">
          从需求沟通、方案确认到开发排期与上线运维，客户可实时查看订单进展，并通过内置客服系统随时反馈建议。
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild>
            <Link href="/signup">
              免费注册
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/signin">已有账号，去登录</Link>
          </Button>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Workflow className="h-4 w-4 text-cyan-300" />
            实时项目看板
            <MessageSquare className="ml-3 h-4 w-4 text-purple-300" />
            人工客服
          </div>
        </div>
      </div>
    </section>
  );
}
