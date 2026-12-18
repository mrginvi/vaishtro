import { notFound } from "next/navigation";

const sections: Record<string, { title: string; description: string }> = {
  categories: { title: "Categories", description: "Manage your store's main categories and subcategories." },
  orders: { title: "Orders", description: "Order management will show customer orders and their payment and fulfilment status." },
  "custom-requests": { title: "Custom requests", description: "Review customer design references and prepare custom quotations." },
  customers: { title: "Customers", description: "Customer accounts and order history." },
  payments: { title: "Payments", description: "Verified online payments, custom advances, balances and COD collections." },
  content: { title: "Website content", description: "Manage hero content, homepage sections, About Us and footer content." },
  settings: { title: "Settings", description: "Manage store configuration, payment settings, COD rules and advance percentage." }
};

export default async function AdminSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const item = sections[section];
  if (!item) notFound();
  return <div className="border border-neutral-200 bg-white p-7">
    <p className="eyebrow">Admin studio</p><h2 className="mt-2 text-3xl font-medium tracking-tight">{item.title}</h2>
    <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-600">{item.description}</p>
    <p className="mt-8 border-t pt-5 text-xs leading-5 text-neutral-500">This section is scaffolded in the admin navigation. Its create/edit actions and persistence must be completed and tested before this feature is considered live.</p>
  </div>;
}