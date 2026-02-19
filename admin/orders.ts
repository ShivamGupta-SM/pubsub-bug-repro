import { api } from "encore.dev/api";
import { OrderCompleted } from "../shared/topics";

export const completeOrder = api(
  { expose: true, method: "POST", path: "/admin/complete-order" },
  async (params: { orderId: string; userId: string }): Promise<{ ok: boolean }> => {
    await OrderCompleted.publish({ orderId: params.orderId, userId: params.userId });
    return { ok: true };
  }
);
