import Link from "next/link";
import { redirect } from "next/navigation";

import { createRequirementAction } from "@/app/requirements/new/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { auth } from "@/lib/auth";

export default async function NewRequirementPage(
  props: {
    searchParams: Promise<{ error?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <Card>
        <CardHeader>
          <CardTitle>需求意向提交</CardTitle>
          <CardDescription>
            请填写你的业务需求意向、预算和联系方式。提交后我们会安排产品顾问与你确认方案，并在仪表盘同步进度。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {searchParams.error ? (
            <p className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{searchParams.error}</p>
          ) : null}

          <form action={createRequirementAction} className="grid gap-4 md:grid-cols-2">
            <Input name="companyName" required placeholder="公司名称" />
            <Input name="contactName" required placeholder="联系人" />
            <Input name="contactEmail" type="email" required placeholder="联系邮箱" defaultValue={session.user.email ?? ""} />
            <Input name="contactPhone" required placeholder="联系电话 / 微信" />

            <select name="projectType" required className="h-10 rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
              <option value="">选择项目类型</option>
              <option value="管理系统">管理系统</option>
              <option value="电商平台">电商平台</option>
              <option value="官网/品牌站">官网/品牌站</option>
              <option value="小程序/APP">小程序/APP</option>
              <option value="学生作业辅导平台">学生作业辅导平台</option>
              <option value="毕业论文辅导平台">毕业论文辅导平台</option>
              <option value="其他">其他</option>
            </select>

            <select name="budgetRange" required className="h-10 rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
              <option value="">选择预算范围</option>
              <option value="5万以内">5万以内</option>
              <option value="5-20万">5-20万</option>
              <option value="20-50万">20-50万</option>
              <option value="50万以上">50万以上</option>
            </select>

            <Input name="expectedLaunch" required placeholder="预计上线时间（如：2026 Q3）" className="md:col-span-2" />

            <Textarea name="requirements" required placeholder="详细描述你的需求目标、核心功能、业务流程、是否有参考产品等（至少20字）" className="md:col-span-2 min-h-40" />
            <Textarea name="remark" placeholder="补充备注（可选）：如对技术栈、部署方式、保密协议等要求" className="md:col-span-2" />

            <div className="md:col-span-2 flex gap-3">
              <Button type="submit">提交需求意向单</Button>
              <Button asChild variant="outline">
                <Link href="/dashboard">返回控制台</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
