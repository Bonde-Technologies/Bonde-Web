import { redirect } from "next/navigation";
import { isWaitlistMode } from "@/config/site-mode";
export default function Page() {
  redirect(isWaitlistMode() ? "/#waitlist" : "/#how-it-works");
}
