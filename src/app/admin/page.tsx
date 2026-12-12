import type { Metadata } from "next";
import { AdminPackagesClient } from "@/components/AdminPackagesClient";
import { fetchPackagesResult } from "@/lib/packages-repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Paket Umroh",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const result = await fetchPackagesResult();

  return (
    <AdminPackagesClient
      initialPackages={result.packages}
      initialSource={result.source}
      initialErrorCode={result.errorCode}
      initialErrorMessage={result.errorMessage}
    />
  );
}
