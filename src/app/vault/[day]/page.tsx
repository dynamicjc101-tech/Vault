import Game from "@/components/Game";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ day: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { day } = await params;
  return { title: `THE VAULT No. ${day} · Past vault` };
}

/** A past vault, replayable any time. Game sends today's (or future) numbers back home. */
export default async function PastVault({ params }: Props) {
  const { day } = await params;
  return <Game key={day} archiveDay={Number(day)} />;
}
