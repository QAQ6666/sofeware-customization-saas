"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const flowSchema = z.object({
  frontendStack: z.string().min(1, "请选择前端技术栈"),
  backendStack: z.string().min(1, "请选择后端技术栈"),
  algorithmNeed: z.string().min(1, "请选择算法需求"),
  projectCycle: z.string().min(1, "请选择项目周期"),
  teamSize: z.coerce.number().min(1, "团队人数至少 1 人").max(30, "团队人数过大"),
  requirementBrief: z.string().min(10, "需求简介至少 10 个字"),
  estimatedPrice: z.coerce.number().min(1000, "预估价格不合法")
});

export async function createFlowOrderAction(formData: FormData) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) redirect("/signin");

  const parsed = flowSchema.safeParse({
    frontendStack: formData.get("frontendStack"),
    backendStack: formData.get("backendStack"),
    algorithmNeed: formData.get("algorithmNeed"),
    projectCycle: formData.get("projectCycle"),
    teamSize: formData.get("teamSize"),
    requirementBrief: formData.get("requirementBrief"),
    estimatedPrice: formData.get("estimatedPrice")
  });

  if (!parsed.success) {
    redirect(`/requirements/process?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "参数错误")}`);
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) redirect("/signin");

  const created = await prisma.customizationFlowOrder.create({
    data: {
      ...parsed.data,
      userId: user.id,
      flowStage: "DISCOVERY"
    },
    select: { id: true }
  });

  redirect(`/requirements/process?success=1&flowId=${created.id}`);
}
