import "server-only";
import { Whop } from "@whop/sdk";

export const whopsdk = new Whop({
  apiKey: process.env.WHOP_API_KEY || "missing",
  webhookKey: btoa(process.env.WHOP_WEBHOOK_SECRET || ""),
});
