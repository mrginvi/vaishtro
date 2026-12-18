import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";

const adminLinks = [
  ["Overview", "/admin"], ["Products", "/admin/products"], ["Categories", "/admin/categories"],
  ["Orders", "/admin/orders"], ["Custom requests", "/admin/custom-requests"],
  ["Customers", "/admin/customers"], ["Payments", "/admin/payments"], ["Website content", "/admin/content"],
  ["Settings", "/admin/settings"]
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user || !["ADMIN", "SUPER_ADMIN", "STAFF"].includes(session.user.role)) redirect("/account/login");
  return (
    <div className="min-h-[75vh] bg-[#f7f7f5]">
      <div className="site-shell grid gap-8 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit border border-neutral-200 bg-white p-5">
          <p className="text-xs uppercase tracking-[.16em] text-neutral-500">VAISHTRO</p>
          <h1 className="mt-2 text-xl font-semibold">Admin studio</h1>
          <nav className="mt-7 flex flex-wrap gap-2 lg:flex-col">
            {adminLinks.map(([label, href]) => <Link key={href} href={href} className="rounded-md px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100 hover:text-black">{label}</Link>)}
          </nav>
        </aside>
        <section className="min-w-0">{children}</section>
      </div>
    </div>
  );
}