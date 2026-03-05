import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";

export const chatRouter = createTRPCRouter({
  byOrder: protectedProcedure.input(z.object({ orderId: z.string() })).query(async ({ ctx, input }) => {
    return ctx.prisma.customerMessage.findMany({
      where: { orderId: input.orderId },
      orderBy: { createdAt: "asc" }
    });
  }),
  send: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        content: z.string().min(1)
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.customerMessage.create({
        data: {
          orderId: input.orderId,
          content: input.content,
          senderRole: "CUSTOMER"
        }
      });
    })
});
