import Link from "next/link";

import { signIn } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AuthError } from "next-auth"

export default async function SignInPage(
  props: {
    searchParams: Promise<{ registered?: string }>;
  }
) {
  const searchParams = await props.searchParams;

  const sign = async (formData : FormData) => {
    "use server";
    try {
      await signIn("credentials", {
        email: formData.get("email"),
        password: formData.get("password"),
        redirectTo: "/dashboard"
      });
    } catch (error) {
      if (error instanceof AuthError) {
        if (error.type === "CredentialsSignin") {
          throw new Error("邮箱或密码错误")
        }
        throw new Error("登录出错，请重试")
      }
      throw error
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>客户登录</CardTitle>
          <CardDescription>使用邮箱密码登录，查看定制订单和项目进度。</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {searchParams.registered === "1" ? (
            <p className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">注册成功，请登录。</p>
          ) : null}
          <form
            action={sign}
            className="space-y-4"
          >
            <Input name="email" type="email" required placeholder="邮箱" />
            <Input name="password" type="password" required placeholder="密码" />
            <Button className="w-full">登录</Button>
          </form>
          <p className="text-sm text-slate-300">
            还没有账号？
            <Link href="/signup" className="ml-1 text-cyan-300 hover:text-cyan-200">
              去注册
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
