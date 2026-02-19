import { Subscription } from "encore.dev/pubsub";
import { OrderCreated, OrderCompleted } from "../../shared/topics";

const _onCreated = new Subscription(OrderCreated, "on-order-created", {
  handler: async (event) => {
    console.log("Order created:", event.orderId, event.userId, event.amount);
  },
});

const _onCompleted = new Subscription(OrderCompleted, "on-order-completed", {
  handler: async (event) => {
    console.log("Order completed:", event.orderId, event.userId);
  },
});
