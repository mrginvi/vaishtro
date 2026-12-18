import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <section className="site-shell flex min-h-[65vh] items-center justify-center py-16">
      <div className="w-full max-w-md">
        <p className="eyebrow text-center">Welcome back</p>
        <h1 className="mt-3 text-center text-4xl font-medium tracking-tight">Sign in to VAISHTRO</h1>
        <p className="mt-3 text-center text-sm text-neutral-500">Access your orders, saved items and custom requests.</p>
        <LoginForm />
      </div>
    </section>
  );
}