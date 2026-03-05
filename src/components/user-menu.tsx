import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { signOut } from "@/lib/auth";

type UserMenuProps = {
  name?: string | null;
  email?: string | null;
};

export function UserMenu({ name, email }: UserMenuProps) {
  return (
    <details className="group relative">
      <summary className="list-none cursor-pointer">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 hover:border-cyan-300/40">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/20 text-sm font-semibold text-cyan-200">
            {(name?.[0] ?? email?.[0] ?? "U").toUpperCase()}
          </div>
          <div className="text-left">
            <p className="text-xs text-slate-400">当前账号</p>
            <p className="max-w-40 truncate text-sm">{name ?? email ?? "用户"}</p>
          </div>
        </div>
      </summary>

      <Card className="absolute right-0 z-20 mt-2 w-72 border-cyan-300/30 bg-slate-950/95 shadow-glow">
        <CardContent className="space-y-4 p-4">
          <div>
            <p className="text-sm font-semibold">{name ?? "未设置昵称"}</p>
            <p className="text-xs text-slate-400">{email ?? "未绑定邮箱"}</p>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full" variant="secondary">
              <Link href="/profile">查看个人信息</Link>
            </Button>

            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <Button type="submit" className="w-full" variant="outline">
                退出登录
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </details>
  );
}
