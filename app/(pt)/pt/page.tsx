import { redirect } from "next/navigation";
import { showPortuguese } from "../../content";
import Home from "../../home";

export default function Page() {
  if (!showPortuguese) redirect("/");
  return <Home lang="pt" />;
}
