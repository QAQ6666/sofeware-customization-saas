"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, MapPin, Phone, Wifi, WifiOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";

type SupportConsoleProps = {
  orders: Array<{ id: string; title: string }>;
};

export function SupportConsole({ orders }: SupportConsoleProps) {
  const [connected, setConnected] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id ?? "");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setConnected(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  const orderOptions = useMemo(() => orders, [orders]);

  const utils = trpc.useUtils();
  const { data: chats = [] } = trpc.chat.byOrder.useQuery(
    { orderId: selectedOrderId },
    {
      enabled: Boolean(selectedOrderId) && connected,
      refetchInterval: connected ? 2000 : false
    }
  );

  const sendMutation = trpc.chat.send.useMutation({
    onSuccess: async () => {
      if (!selectedOrderId) return;
      await utils.chat.byOrder.invalidate({ orderId: selectedOrderId });
    }
  });

  return (
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <Card className="border-cyan-300/20 bg-gradient-to-br from-slate-950 to-slate-900/90">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-xl">客服实时沟通</CardTitle>
            <p className="mt-1 text-sm text-slate-400">连接完成后可开始会话，消息每 2 秒同步一次。</p>
          </div>
          <Badge variant={connected ? "default" : "outline"} className="gap-1">
            {connected ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
            {connected ? "连接完成" : "连接中..."}
          </Badge>
        </CardHeader>

        <CardContent className="space-y-3">
          <select
            value={selectedOrderId}
            onChange={(event) => setSelectedOrderId(event.target.value)}
            className="h-10 w-full rounded-md border border-white/15 bg-slate-900 px-3 text-sm"
          >
            {orderOptions.map((order) => (
              <option key={order.id} value={order.id}>
                {order.title}
              </option>
            ))}
          </select>

          <div className="h-[420px] space-y-2 overflow-y-auto rounded-xl border border-white/10 bg-slate-900/50 p-4">
            {!connected ? (
              <p className="text-sm text-slate-400">正在连接客服系统，请稍候...</p>
            ) : chats.length ? (
              chats.map((item) => (
                <div
                  key={item.id}
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                    item.senderRole === "CUSTOMER" ? "ml-auto bg-cyan-500/20 text-cyan-100" : "bg-slate-800 text-slate-100"
                  }`}
                >
                  {item.content}
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400">暂无消息，连接完成后可以先发送你的问题。</p>
            )}
          </div>

          <div className="space-y-2">
            <Textarea
              placeholder={connected ? "请输入你想咨询的问题..." : "连接完成后可输入"}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={!connected}
            />
            <Button
              className="w-full"
              disabled={!connected || !selectedOrderId || !message.trim() || sendMutation.isPending}
              onClick={async () => {
                await sendMutation.mutateAsync({ orderId: selectedOrderId, content: message.trim() });
                setMessage("");
              }}
            >
              发送给客服
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <div
          className="h-44 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(2,6,23,.35), rgba(2,6,23,.75)), url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80')"
          }}
        />
        <CardContent className="space-y-4 p-4">
          <h3 className="text-lg font-semibold">联系我们</h3>
          <div className="space-y-3 text-sm text-slate-300">
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-cyan-300" /> 400-800-9527
            </p>
            <p className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-cyan-300" /> NebulaForge 软件定制中心
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan-300" /> 上海市浦东新区张江高科园区 · 创新大道 88 号
            </p>
          </div>
          <p className="rounded-md border border-cyan-300/20 bg-cyan-500/5 p-3 text-xs text-cyan-100">
            在线客服工作时间：周一至周日 09:00 - 22:00。非工作时段消息会在上班后第一时间回复。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
