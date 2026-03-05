import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";

export const orderRouter = createTRPCRouter({
  myOrders: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.order.findMany({
      where: {
        user: {
          email: ctx.userEmail
        }
      },
      include: {
        progressLogs: {
          orderBy: { createdAt: "desc" }
        }
      },
      orderBy: {
        updatedAt: "desc"
      }
    });
  }),
  addSuggestion: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        content: z.string().min(5, "建议至少 5 个字")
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
