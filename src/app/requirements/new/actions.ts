"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const requirementSchema = z.object({
  companyName: z.string().min(2, "公司名称至少 2 个字符"),
  contactName: z.string().min(2, "联系人至少 2 个字符"),
  contactEmail: z.string().email("请输入合法邮箱"),
  contactPhone: z.string().min(6, "联系电话不正确"),
  projectType: z.string().min(2, "请选择项目类型"),
  budgetRange: z.string().min(2, "请选择预算范围"),
  expectedLaunch: z.string().min(2, "请选择预计上线时间"),
  requirements: z.string().min(20, "需求描述至少 20 个字"),
  remark: z.string().max(1000).optional()
});

export async function createRequirementAction(formData: FormData) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    redirect("/signin");
  }

  const parsed = requirementSchema.safeParse({
    companyName: formData.get("companyName"),
    contactName: formData.get("contactName"),
    contactEmail: formData.get("contactEmail"),
    contactPhone: formData.get("contactPhone"),
    projectType: formData.get("projectType"),
    budgetRange: formData.get("budgetRange"),
    expectedLaunch: formData.get("expectedLaunch"),
    requirements: formData.get("requirements"),
    remark: formData.get("remark") || undefined
  });

  if (!parsed.success) {
    redirect(`/requirements/new?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "参数错误")}`);
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    redirect("/signin");
  }

  await prisma.requirementRequest.create({
    data: {
      ...parsed.data,
      userId: user.id
    }
  });

  redirect("/dashboard?request=1");
}
