import { api } from "encore.dev/api";
import { OrderCreated } from "../shared/topics";

export const triggerOrder = api(
  { expose: true, method: "POST", path: "/cron/trigger-order" },
  async (params: { userId: string; amount: number }): Promise<{ orderId: string }> => {
    const orderId = crypto.randomUUID();
    await OrderCreated.publish({ orderId, userId: params.userId, amount: params.amount });
    return { orderId };
  }
);
