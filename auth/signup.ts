import { api } from "encore.dev/api";
import { UserCreated } from "../shared/topics";

export const signUp = api(
  { expose: true, method: "POST", path: "/auth/sign-up" },
  async (params: { email: string; name: string }): Promise<{ userId: string }> => {
    const userId = crypto.randomUUID();
    await UserCreated.publish({ userId, email: params.email, name: params.name });
    return { userId };
  }
);
