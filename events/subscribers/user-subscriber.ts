import { Subscription } from "encore.dev/pubsub";
import { UserCreated } from "../../shared/topics";

const _ = new Subscription(UserCreated, "on-user-created", {
  handler: async (event) => {
    console.log("User created:", event.userId, event.email, event.name);
  },
});
