import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardClient } from "@/components/dashboard-client";
import { UserMenu } from "@/components/user-menu";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { TRPCProvider } from "@/lib/trpc";

export default async function DashboardPage(
  props: {
    searchParams: Promise<{ request?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-6 px-6 py-8">
      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4 space-y-0">
          <div>
            <CardTitle className="text-2xl">欢迎回来，{session.user.name ?? session.user.email}</CardTitle>
            <p className="mt-2 text-sm text-slate-300">在这里查看你的软件定制订单、开发进度和客服反馈。</p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild variant="secondary">
              <Link href="/support">客服中心</Link>
            </Button>
            <Button asChild>
              <Link href="/requirements/new">需求意向提交</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/requirements/process">需求定制流程</Link>
            </Button>
            <UserMenu name={session.user.name} email={session.user.email} />
          </div>
        </CardHeader>
        {searchParams.request === "1" ? (
          <CardContent>
            <p className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
              需求意向单提交成功，我们会尽快与你联系并创建订单。
            </p>
          </CardContent>
        ) : null}
      </Card>
      <TRPCProvider>
        <DashboardClient />
      </TRPCProvider>
    </main>
  );
}
