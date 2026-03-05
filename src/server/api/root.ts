import { createTRPCRouter } from "@/server/api/trpc";
import { orderRouter } from "@/server/api/routers/order";
import { chatRouter } from "@/server/api/routers/chat";

export const appRouter = createTRPCRouter({
  order: orderRouter,
  chat: chatRouter
});

export type AppRouter = typeof appRouter;
