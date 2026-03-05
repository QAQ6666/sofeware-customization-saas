"use client";

import { type ComponentType, useMemo, useState } from "react";
import Link from "next/link";
import { Clock3, FolderKanban, MessageCircle, Rocket, Timer } from "lucide-react";

import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

const statusMap: Record<string, string> = {
  REQUIREMENT: "需求确认",
  DEVELOPING: "开发中",
  TESTING: "测试中",
  DELIVERED: "已交付"
};

const statusTone: Record<string, "default" | "secondary" | "outline"> = {
  REQUIREMENT: "outline",
  DEVELOPING: "default",
  TESTING: "secondary",
  DELIVERED: "secondary"
};

export function DashboardClient() {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const utils = trpc.useUtils();
  const { data: ordersData, isLoading } = trpc.order.myOrders.useQuery();
  const orders = useMemo(() => (Array.isArray(ordersData) ? ordersData : []), [ordersData]);
  const orderId = useMemo(() => selectedOrderId ?? orders[0]?.id, [selectedOrderId, orders]);
  const activeOrder = useMemo(() => orders.find((order) => order.id === orderId) ?? orders[0], [orderId, orders]);

  const { data: chats = [] } = trpc.chat.byOrder.useQuery({ orderId: orderId ?? "" }, { enabled: Boolean(orderId) });

  const chatMutation = trpc.chat.send.useMutation({
    onSuccess: async () => {
      if (!orderId) return;
      await utils.chat.byOrder.invalidate({ orderId });
    }
  });

  const summary = useMemo(() => {
    const total = orders.length;
    const developing = orders.filter((item) => item.status === "DEVELOPING").length;
    const delivered = orders.filter((item) => item.status === "DELIVERED").length;
    const avgProgress = total ? Math.round(orders.reduce((acc, item) => acc + item.progressPercent, 0) / total) : 0;
    return { total, developing, delivered, avgProgress };
  }, [orders]);

  if (isLoading) {
    return <p>加载中...</p>;
  }

  if (!orders.length) {
    return (
      <Card className="border-dashed border-cyan-300/30 bg-gradient-to-br from-cyan-500/5 to-purple-500/5">
        <CardHeader>
          <CardTitle>你还没有定制订单</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          <p>你目前还没有定制订单，是否前往需求意向提交页面？提交后订单会在这里显示实时进度百分比与里程碑。</p>
          <Button asChild>
            <Link href="/requirements/new">前往需求意向提交</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard icon={FolderKanban} title="我的订单" value={`${summary.total}`} hint="累计定制项目" />
        <StatsCard icon={Rocket} title="开发中" value={`${summary.developing}`} hint="正在推进" />
        <StatsCard icon={Clock3} title="已交付" value={`${summary.delivered}`} hint="已上线/验收" />
        <StatsCard icon={Timer} title="平均进度" value={`${summary.avgProgress}%`} hint="所有订单平均" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {orders.map((order) => {
            const isActive = order.id === (activeOrder?.id ?? orderId);
            return (
              <Card
                key={order.id}
                className={
                  isActive
                    ? "border-cyan-300/60 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 shadow-glow"
                    : "border-white/10"
                }
              >
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{order.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant={statusTone[order.status] ?? "outline"}>{statusMap[order.status] ?? order.status}</Badge>
                      <span className="text-xs text-slate-400">订单ID：{order.id.slice(0, 8)}</span>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={() => setSelectedOrderId(order.id)} type="button">
                    查看客服会话
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-300">{order.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>整体进度</span>
                      <span className="font-semibold text-cyan-300">{order.progressPercent}%</span>
                    </div>
                    <Progress value={order.progressPercent} className="h-2.5" />
                  </div>

                  <div className="rounded-xl border border-white/10 bg-slate-900/40 p-3">
                    <p className="mb-2 text-xs text-slate-400">最近开发动态</p>
                    <ul className="space-y-1 text-sm text-slate-200">
                      {order.progressLogs.length ? (
                        order.progressLogs.slice(0, 4).map((log) => <li key={log.id}>• {log.content}</li>)
                      ) : (
                        <li className="text-slate-400">暂无开发日志，项目经理会尽快更新。</li>
                      )}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="sticky top-6 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-4 w-4 text-cyan-300" /> 客服沟通
            </CardTitle>
            <p className="text-xs text-slate-400">当前订单：{activeOrder?.title ?? "未选择"}</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="max-h-80 space-y-2 overflow-y-auto rounded-xl border border-white/10 p-3">
              {chats.length ? (
                chats.map((item) => (
                  <p key={item.id} className="text-sm text-slate-200">
                    {item.senderRole === "CUSTOMER" ? "你" : "客服"}：{item.content}
                  </p>
                ))
              ) : (
                <p className="text-sm text-slate-400">暂无会话消息，欢迎先发送你的问题。</p>
              )}
            </div>
            <Textarea
              placeholder="请输入你对定制功能的建议..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <Button
              className="w-full"
              disabled={!orderId || chatMutation.isPending || !message.trim()}
              onClick={async () => {
                if (!orderId) return;
                await chatMutation.mutateAsync({ orderId, content: message.trim() });
                setMessage("");
              }}
            >
              发送消息
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({
  icon: Icon,
  title,
  value,
  hint
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  value: string;
  hint: string;
}) {
  return (
    <Card className="bg-gradient-to-br from-slate-900 to-slate-900/60">
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-xs text-slate-400">{title}</p>
          <p className="mt-1 text-2xl font-semibold">{value}</p>
          <p className="mt-1 text-xs text-slate-400">{hint}</p>
        </div>
        <div className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 p-2">
          <Icon className="h-5 w-5 text-cyan-300" />
        </div>
      </CardContent>
    </Card>
  );
}
