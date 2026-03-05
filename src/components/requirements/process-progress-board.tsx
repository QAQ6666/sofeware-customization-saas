"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type StageKey =
  | "DISCOVERY"
  | "ANALYSIS"
  | "DESIGN"
  | "DEVELOPMENT"
  | "TESTING"
  | "DEPLOYMENT"
  | "MAINTENANCE";

const stageList: Array<{ key: StageKey; title: string; desc: string }> = [
  { key: "DISCOVERY", title: "需求澄清", desc: "确认业务背景、目标与范围。" },
  { key: "ANALYSIS", title: "方案评审", desc: "技术架构评估、风险与排期确认。" },
  { key: "DESIGN", title: "产品/技术设计", desc: "交互、数据库、接口与模块拆分。" },
  { key: "DEVELOPMENT", title: "开发实现", desc: "前后端与算法模块按迭代开发。" },
  { key: "TESTING", title: "联调测试", desc: "功能回归、性能测试与问题修复。" },
  { key: "DEPLOYMENT", title: "上线交付", desc: "部署上线与验收培训。" },
  { key: "MAINTENANCE", title: "持续运维", desc: "监控告警、优化迭代和技术支持。" }
];

export function ProcessProgressBoard({
  currentStage,
  summary
}: {
  currentStage: string;
  summary: string;
}) {
  const [selected, setSelected] = useState<StageKey>(stageList[0].key);

  const currentIndex = useMemo(() => {
    const idx = stageList.findIndex((item) => item.key === currentStage);
    return idx >= 0 ? idx : 0;
  }, [currentStage]);

  const selectedMeta = stageList.find((item) => item.key === selected) ?? stageList[0];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 p-4">
        <p className="text-sm text-cyan-100">流程概要</p>
        <p className="mt-1 text-sm text-slate-200">{summary}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {stageList.map((stage, index) => {
          const done = index <= currentIndex;
          const isSelected = selected === stage.key;

          return (
            <button
              key={stage.key}
              type="button"
              onClick={() => setSelected(stage.key)}
              className={`rounded-xl border p-3 text-left transition ${
                isSelected
                  ? "border-cyan-300/70 bg-cyan-500/10"
                  : done
                    ? "border-emerald-400/30 bg-emerald-500/5"
                    : "border-white/10 bg-slate-900/50"
              }`}
            >
              <p className="text-sm font-semibold">{stage.title}</p>
              <p className="mt-1 text-xs text-slate-400">节点 {index + 1}</p>
              <div className="mt-2">
                <Badge variant={done ? "secondary" : "outline"}>{done ? "已推进" : "未开始"}</Badge>
              </div>
            </button>
          );
        })}
      </div>

      <Card>
        <CardContent className="space-y-2 p-4">
          <p className="text-sm font-semibold">节点详情：{selectedMeta.title}</p>
          <p className="text-sm text-slate-300">{selectedMeta.desc}</p>
          <p className="text-xs text-slate-400">这里是节点详情占位区（后续可补充文档、里程碑、负责人、时间线等具体内容）。</p>
        </CardContent>
      </Card>
    </div>
  );
}
