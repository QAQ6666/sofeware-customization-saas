"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { createFlowOrderAction } from "@/app/requirements/process/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function FlowWizard({
  success,
  error,
  flowId
}: {
  success?: string;
  error?: string;
  flowId?: string;
}) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [frontendStack, setFrontendStack] = useState("Web 端（React + Next.js）");
  const [backendStack, setBackendStack] = useState("Java + Spring Boot");
  const [algorithmNeed, setAlgorithmNeed] = useState("无 AI 方向需求");
  const [projectCycle, setProjectCycle] = useState("3个月");
  const [teamSize, setTeamSize] = useState(4);
  const [environmentService, setEnvironmentService] = useState("无需部署环境");
  const [goLiveService, setGoLiveService] = useState("仅交付源码与文档");
  const [serverPlan, setServerPlan] = useState("客户自备服务器");
  const [projectBusinessType, setProjectBusinessType] = useState("企业管理系统");
  const [targetUsers, setTargetUsers] = useState("企业内部员工");
  const [coreFeatureModules, setCoreFeatureModules] = useState("账号权限、数据录入、报表统计、审批流");
  const [dataSourceAndIntegrations, setDataSourceAndIntegrations] = useState("Excel 导入导出、企业微信通知");
  const [acceptanceCriteria, setAcceptanceCriteria] = useState("核心流程可跑通，支持 50+ 人同时在线");
  const [operationAndMaintenanceExpectations, setOperationAndMaintenanceExpectations] = useState("提供上线后 1 个月缺陷修复");
  const [requirementBrief, setRequirementBrief] = useState("");

  const estimatedPrice = useMemo(() => {
    const base = 28000;
    const cycleFactor = projectCycle === "1个月" ? 1.25 : projectCycle === "3个月" ? 1 : 0.9;
    const algoFactor = algorithmNeed === "复杂数据处理规则" ? 1.25 : algorithmNeed === "基础数据统计" ? 1.1 : 1;
    const teamFactor = 1 + Math.max(teamSize - 3, 0) * 0.16;
    const envFactor = environmentService === "需要部署环境（含上线）" ? 1.18 : 1;
    const filingFactor = goLiveService === "需要上线备案协助" ? 1.12 : 1;
    const serverFactor = serverPlan === "需我方代购并托管服务器" ? 1.15 : 1;
    return Math.round(base * cycleFactor * algoFactor * teamFactor * envFactor * filingFactor * serverFactor);
  }, [projectCycle, algorithmNeed, teamSize, environmentService, goLiveService, serverPlan]);

  const mergedRequirementBrief = `【项目业务类型】${projectBusinessType}\n【目标用户】${targetUsers}\n【核心功能模块】${coreFeatureModules}\n【数据来源与对接】${dataSourceAndIntegrations}\n【验收标准】${acceptanceCriteria}\n【运维预期】${operationAndMaintenanceExpectations}\n【补充说明】${requirementBrief}`;

  return (
    <>
      {success === "1" ? (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/70 px-4">
          <Card className="w-full max-w-md border-cyan-300/40">
            <CardHeader>
              <CardTitle>下单成功</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-300">需求定制流程单已提交，请等待专业人员与你对接。</p>
              <div className="space-y-2">
                <Button asChild className="w-full">
                  <Link href={flowId ? `/requirements/process/${flowId}` : "/requirements/process"}>查看流程进度页</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/profile">前往个人中心查看我的流程单</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>需求定制流程下单</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {error ? <p className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p> : null}

          <div className="flex gap-2 text-sm">
            <span className={`rounded-full px-3 py-1 ${step === 1 ? "bg-cyan-500/20 text-cyan-200" : "bg-slate-800 text-slate-400"}`}>步骤1：技术栈信息</span>
            <span className={`rounded-full px-3 py-1 ${step === 2 ? "bg-cyan-500/20 text-cyan-200" : "bg-slate-800 text-slate-400"}`}>步骤2：环境与上线配置</span>
            <span className={`rounded-full px-3 py-1 ${step === 3 ? "bg-cyan-500/20 text-cyan-200" : "bg-slate-800 text-slate-400"}`}>步骤3：项目业务类型</span>
            <span className={`rounded-full px-3 py-1 ${step === 4 ? "bg-cyan-500/20 text-cyan-200" : "bg-slate-800 text-slate-400"}`}>步骤4：预估价格与下单</span>
          </div>

          <form action={createFlowOrderAction} className="space-y-4">
            <input type="hidden" name="estimatedPrice" value={estimatedPrice} />
            <input type="hidden" name="requirementBrief" value={mergedRequirementBrief} />

            {step === 1 ? (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-1 text-sm">
                  <span>前端技术栈</span>
                  <select name="frontendStack" value={frontendStack} onChange={(e) => setFrontendStack(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>Web 端（React + Next.js）</option>
                    <option>Web 端（Vue + Nuxt）</option>
                    <option>微信小程序（原生/uni-app）</option>
                    <option>管理系统中后台（Ant Design Pro）</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm">
                  <span>后端技术栈</span>
                  <select name="backendStack" value={backendStack} onChange={(e) => setBackendStack(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>Java + Spring Boot</option>
                    <option>Python + Django/FastAPI</option>
                    <option>Node.js + NestJS</option>
                    <option>混合架构（Java + Node.js）</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm">
                  <span>数据处理复杂度</span>
                  <select name="algorithmNeed" value={algorithmNeed} onChange={(e) => setAlgorithmNeed(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>无 AI 方向需求</option>
                    <option>基础数据统计</option>
                    <option>复杂数据处理规则</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm">
                  <span>项目周期</span>
                  <select name="projectCycle" value={projectCycle} onChange={(e) => setProjectCycle(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>1个月</option>
                    <option>3个月</option>
                    <option>6个月</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm md:col-span-2">
                  <span>研发团队人数</span>
                  <Input name="teamSize" type="number" min={1} max={30} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} />
                </label>

                <div className="md:col-span-2">
                  <Button type="button" onClick={() => setStep(2)}>
                    下一步：环境与上线配置
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-1 text-sm">
                  <span>是否需要配置/部署环境（含上线）</span>
                  <select name="environmentService" value={environmentService} onChange={(e) => setEnvironmentService(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>无需部署环境</option>
                    <option>需要部署环境（含上线）</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm">
                  <span>上线备案操作支持</span>
                  <select name="goLiveService" value={goLiveService} onChange={(e) => setGoLiveService(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>仅交付源码与文档</option>
                    <option>需要上线备案协助</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm md:col-span-2">
                  <span>服务器方案</span>
                  <select name="serverPlan" value={serverPlan} onChange={(e) => setServerPlan(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>客户自备服务器</option>
                    <option>需我方代购并托管服务器</option>
                  </select>
                </label>

                <p className="rounded-md border border-amber-200/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-100 md:col-span-2">
                  提示：如需服务器资源（云主机、数据库、对象存储、CDN）将按实际配置单独收费，不包含在基础开发报价中。
                </p>

                <div className="md:col-span-2 flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>
                    返回上一步
                  </Button>
                  <Button type="button" onClick={() => setStep(3)}>
                    下一步：填写业务信息
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-1 text-sm">
                  <span>项目业务类型</span>
                  <select value={projectBusinessType} onChange={(e) => setProjectBusinessType(e.target.value)} className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm">
                    <option>企业管理系统</option>
                    <option>Web 端业务平台</option>
                    <option>微信小程序</option>
                    <option>学生作业辅导平台</option>
                    <option>毕业论文辅导平台</option>
                  </select>
                </label>

                <label className="space-y-1 text-sm">
                  <span>目标用户群体</span>
                  <Input value={targetUsers} onChange={(e) => setTargetUsers(e.target.value)} placeholder="如：教务老师、学生、运营人员" />
                </label>

                <label className="space-y-1 text-sm md:col-span-2">
                  <span>核心功能模块（参考行业常见需求）</span>
                  <Textarea value={coreFeatureModules} onChange={(e) => setCoreFeatureModules(e.target.value)} className="min-h-24" />
                </label>

                <label className="space-y-1 text-sm md:col-span-2">
                  <span>数据来源与第三方对接</span>
                  <Textarea value={dataSourceAndIntegrations} onChange={(e) => setDataSourceAndIntegrations(e.target.value)} className="min-h-20" />
                </label>

                <label className="space-y-1 text-sm md:col-span-2">
                  <span>验收标准</span>
                  <Textarea value={acceptanceCriteria} onChange={(e) => setAcceptanceCriteria(e.target.value)} className="min-h-20" />
                </label>

                <label className="space-y-1 text-sm md:col-span-2">
                  <span>运维与售后期望</span>
                  <Textarea value={operationAndMaintenanceExpectations} onChange={(e) => setOperationAndMaintenanceExpectations(e.target.value)} className="min-h-20" />
                </label>

                <div className="md:col-span-2 flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(2)}>
                    返回上一步
                  </Button>
                  <Button type="button" onClick={() => setStep(4)}>
                    下一步：预估价格与确认下单
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/10 p-4">
                  <p className="text-sm text-cyan-100">根据当前配置，预估价格：</p>
                  <p className="mt-1 text-3xl font-bold text-cyan-200">¥{estimatedPrice.toLocaleString()}</p>
                </div>

                <Textarea
                  placeholder="请补充其他需要我们注意的细节..."
                  value={requirementBrief}
                  onChange={(e) => setRequirementBrief(e.target.value)}
                  required
                />

                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(3)}>
                    返回上一步
                  </Button>
                  <Button type="submit">提交并下单</Button>
                </div>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </>
  );
}
