import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ProcessProgressBoard } from "@/components/requirements/process-progress-board";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ProcessDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user?.email) redirect("/signin");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true }
  });
  if (!user) redirect("/signin");

  const order = await prisma.customizationFlowOrder.findFirst({
    where: {
      id: params.id,
      userId: user.id
    }
  });

  if (!order) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-6 px-6 py-8">
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardTitle className="text-2xl">需求流程进度页</CardTitle>
            <p className="mt-1 text-sm text-slate-300">流程单ID：{order.id.slice(0, 10)} · 预估价格 ¥{order.estimatedPrice.toLocaleString()}</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href="/requirements/process">返回流程中心</Link>
            </Button>
            <Button asChild>
              <Link href="/profile">前往个人中心</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ProcessProgressBoard
            currentStage={order.flowStage}
            summary={`${order.frontendStack} / ${order.backendStack} · ${order.algorithmNeed} · 周期 ${order.projectCycle} · 团队 ${order.teamSize} 人`}
          />
        </CardContent>
      </Card>
    </main>
  );
}
