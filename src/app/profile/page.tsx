import Link from "next/link";
import { redirect } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/signin");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      orders: true,
      requirementRequests: { orderBy: { createdAt: "desc" }, take: 5 },
      customizationFlowOrders: { orderBy: { createdAt: "desc" }, take: 5 }
    }
  });

  if (!user) {
    redirect("/signin");
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl space-y-6 px-6 py-10">
      <Card>
        <CardHeader>
          <CardTitle>个人信息</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <span className="text-slate-400">姓名：</span>
            {user.name ?? "未设置"}
          </p>
          <p>
            <span className="text-slate-400">邮箱：</span>
            {user.email}
          </p>
          <p>
            <span className="text-slate-400">我的订单数：</span>
            {user.orders.length}
          </p>
          <p>
            <span className="text-slate-400">需求意向单：</span>
            {user.requirementRequests.length}
          </p>
          <p>
            <span className="text-slate-400">需求定制流程单：</span>
            {user.customizationFlowOrders.length}
          </p>
          <p>
            <span className="text-slate-400">注册时间：</span>
            {new Date(user.createdAt).toLocaleString("zh-CN")}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">我提交的需求意向单</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {user.requirementRequests.length ? (
              user.requirementRequests.map((item) => (
                <div key={item.id} className="rounded-md border border-white/10 p-3">
                  <p className="font-medium">{item.companyName}</p>
                  <p className="text-slate-400">{item.projectType} · {item.budgetRange}</p>
                  <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString("zh-CN")}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-400">暂无需求意向单。</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">我提交的需求定制流程单</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {user.customizationFlowOrders.length ? (
              user.customizationFlowOrders.map((item) => (
                <div key={item.id} className="rounded-md border border-white/10 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{item.frontendStack} / {item.backendStack}</p>
                    <Badge variant="secondary">¥{item.estimatedPrice.toLocaleString()}</Badge>
                  </div>
                  <p className="text-slate-400">{item.algorithmNeed} · 周期 {item.projectCycle}</p>
                  <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString("zh-CN")}</p>
                  <div className="mt-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/requirements/process/${item.id}`}>查看流程进度</Link>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400">暂无需求定制流程单。</p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="secondary">
          <Link href="/dashboard">返回仪表盘</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/requirements/new">提交需求意向</Link>
        </Button>
        <Button asChild>
          <Link href="/requirements/process">填写需求定制流程</Link>
        </Button>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <Button type="submit" variant="outline">
            退出登录
          </Button>
        </form>
      </div>
    </main>
  );
}
