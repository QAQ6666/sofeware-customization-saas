import Link from "next/link";
import { redirect } from "next/navigation";

import { FlowWizard } from "@/components/requirements/flow-wizard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function RequirementProcessPage({
  searchParams
}: {
  searchParams: { success?: string; error?: string; flowId?: string };
}) {
  const session = await auth();
  if (!session?.user?.email) redirect("/signin");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { customizationFlowOrders: { orderBy: { createdAt: "desc" }, take: 5 } }
  });

  if (!user) redirect("/signin");

  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-6 px-6 py-8">
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-2xl">需求定制流程</CardTitle>
            <p className="mt-1 text-sm text-slate-300">登录后可按 4 步完成技术栈、部署上线、业务类型与报价确认，支持学生作业辅导、毕业论文辅导、管理系统与小程序等方向（不含 AI 项目）。</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/dashboard">返回仪表盘</Link>
          </Button>
        </CardHeader>
      </Card>

      <FlowWizard success={searchParams.success} error={searchParams.error} flowId={searchParams.flowId} />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">我的流程单快捷入口</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {user.customizationFlowOrders.length ? (
            user.customizationFlowOrders.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-md border border-white/10 p-3">
                <div>
                  <p className="font-medium">{item.frontendStack} / {item.backendStack}</p>
                  <p className="text-slate-400">{new Date(item.createdAt).toLocaleString("zh-CN")}</p>
                </div>
                <Button asChild size="sm" variant="secondary">
                  <Link href={`/requirements/process/${item.id}`}>查看流程进度</Link>
                </Button>
              </div>
            ))
          ) : (
            <p className="text-slate-400">暂无流程单，先在上方完成下单。</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
