import Link from "next/link";
import { redirect } from "next/navigation";

import { SupportConsole } from "@/components/support/support-console";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TRPCProvider } from "@/lib/trpc";

const CONSULT_ORDER_TITLE = "在线咨询会话";

export default async function SupportPage() {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/signin");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { orders: { select: { id: true, title: true } } }
  });

  if (!user) {
    redirect("/signin");
  }

  let orders = user.orders;

  if (!orders.length) {
    const consultOrder = await prisma.order.create({
      data: {
        userId: user.id,
        title: CONSULT_ORDER_TITLE,
        description: "用于客户在无正式订单时进行售前/售后咨询。",
        customizationMeta: { source: "support-consult" },
        progressPercent: 5
      },
      select: { id: true, title: true }
    });

    orders = [consultOrder];
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-6 px-6 py-8">
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-2xl">客户服务中心</CardTitle>
            <p className="mt-1 text-sm text-slate-300">在这里与你的专属客服进行实时沟通，讨论需求细节与项目进展。</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/dashboard">返回仪表盘</Link>
          </Button>
        </CardHeader>
      </Card>

      <TRPCProvider>
        <SupportConsole orders={orders} />
      </TRPCProvider>
    </main>
  );
}
