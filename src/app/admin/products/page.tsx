import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: "desc" }, take: 100 });
  return <div>
    <p className="eyebrow">Catalogue</p><h2 className="mt-2 text-3xl font-medium tracking-tight">Products</h2>
    <p className="mt-2 text-sm text-neutral-500">Your product catalogue from the database.</p>
    <div className="mt-7 overflow-x-auto border border-neutral-200 bg-white">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="border-b bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500"><tr><th className="p-4">Product</th><th className="p-4">Category</th><th className="p-4">Price</th><th className="p-4">Status</th></tr></thead>
        <tbody>{products.map(p => <tr key={p.id} className="border-b last:border-0"><td className="p-4 font-medium">{p.name}</td><td className="p-4">{p.category.name}</td><td className="p-4">{formatINR(p.pricePaise)}</td><td className="p-4">{p.status}</td></tr>)}
        {products.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-neutral-500">No products yet. Your catalogue will appear here after products are added.</td></tr>}</tbody>
      </table>
    </div>
  </div>;
}