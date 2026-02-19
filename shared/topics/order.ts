import { Topic } from "encore.dev/pubsub";

export interface OrderCreatedEvent {
  orderId: string;
  userId: string;
  amount: number;
}

export interface OrderCompletedEvent {
  orderId: string;
  userId: string;
}

export const OrderCreated = new Topic<OrderCreatedEvent>("order-created", {
  deliveryGuarantee: "at-least-once",
});

export const OrderCompleted = new Topic<OrderCompletedEvent>("order-completed", {
  deliveryGuarantee: "at-least-once",
});
