import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const [orders, users, revenue, pending] = await Promise.all([
    prisma.order.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.payment.aggregate({ where: { status: "SUCCEEDED" }, _sum: { amountPaise: true } }),
    prisma.order.count({ where: { status: { in: ["PAYMENT_PENDING", "PROCESSING"] } } })
  ]);

  const stats = [
    ["Total orders", String(orders)], ["Customers", String(users)],
    ["Verified collections", formatINR(revenue._sum.amountPaise ?? 0)], ["Pending orders", String(pending)]
  ];

  return (
    <div>
      <p className="eyebrow">Store management</p>
      <h2 className="mt-2 text-3xl font-medium tracking-tight">Overview</h2>
      <p className="mt-2 text-sm text-neutral-500">A live snapshot from your VAISHTRO database.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => <div key={label} className="border border-neutral-200 bg-white p-5"><p className="text-sm text-neutral-500">{label}</p><p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p></div>)}
      </div>
      <div className="mt-8 border border-neutral-200 bg-white p-6">
        <h3 className="font-medium">Getting your store ready</h3>
        <p className="mt-2 text-sm leading-6 text-neutral-600">Add your first real products, upload the official brand logo, configure Razorpay and review store policies before accepting customer orders.</p>
      </div>
    </div>
  );
}