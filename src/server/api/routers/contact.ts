import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const contactRouter = createTRPCRouter({
  submit: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().max(30).optional(),
        business: z.string().optional(),
        message: z.string().min(10),
      }),
    )
    .mutation(async ({ input }) => {
      // TODO: wire up email/CRM delivery. For now, just log the payload.
      console.log("[contact.submit] received submission:", input);

      return { ok: true };
    }),
});
