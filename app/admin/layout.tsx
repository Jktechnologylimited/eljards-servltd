import type { ReactNode } from "react";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  return (
    <div className="min-h-screen bg-gray-100">
      {session && (
        <header className="bg-blue-900 text-white">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/admin" className="font-bold text-lg">
              Eljards Admin
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/admin" className="hover:underline">
                Posts
              </Link>
              <Link href="/admin/posts/new" className="hover:underline">
                New Post
              </Link>
              <Link href="/blog" className="hover:underline" target="_blank">
                View Blog
              </Link>
              <LogoutButton />
            </div>
          </div>
        </header>
      )}
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
