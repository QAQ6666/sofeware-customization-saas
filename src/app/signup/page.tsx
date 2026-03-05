import Link from "next/link";

import { signupAction } from "@/app/signup/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default async function SignUpPage(
  props: {
    searchParams: Promise<{ error?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>注册账号</CardTitle>
          <CardDescription>创建账号后即可登录查看你的软件定制订单与开发进度。</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {searchParams.error ? (
            <p className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{searchParams.error}</p>
          ) : null}
          <form action={signupAction} className="space-y-4">
            <Input name="name" required placeholder="姓名 / 公司名" />
            <Input name="email" type="email" required placeholder="邮箱" />
            <Input name="password" type="password" required placeholder="密码（至少 6 位）" />
            <Input name="confirmPassword" type="password" required placeholder="确认密码" />
            <Button className="w-full" type="submit">
              注册并前往登录
            </Button>
          </form>
          <p className="text-sm text-slate-300">
            已有账号？
            <Link href="/signin" className="ml-1 text-cyan-300 hover:text-cyan-200">
              立即登录
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
