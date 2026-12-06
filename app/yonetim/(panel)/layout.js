import { redirect } from "next/navigation";
import { girisVar } from "@/lib/auth";
import { PanelMenu } from "../PanelMenu";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }) {
  if (!(await girisVar())) redirect("/yonetim/giris");
  return (
    <>
      <PanelMenu />
      <main className="cerceve">{children}</main>
    </>
  );
}
