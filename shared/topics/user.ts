import { Topic } from "encore.dev/pubsub";

export interface UserCreatedEvent {
  userId: string;
  email: string;
  name: string;
}

export const UserCreated = new Topic<UserCreatedEvent>("user-created", {
  deliveryGuarantee: "at-least-once",
});
