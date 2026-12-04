import ArchiveList from "@/components/ArchiveList";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "THE VAULT · Past vaults",
};

export default function ArchivePage() {
  return <ArchiveList />;
}
