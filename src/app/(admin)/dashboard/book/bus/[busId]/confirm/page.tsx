import { mockBuses } from "../../mockBuses";
import ConfirmBusClient from "./ConfirmBusClient";
import { notFound } from "next/navigation";

/**
 * REQUIRED for output: export
 */
export function generateStaticParams() {
  return mockBuses.map((bus) => ({
    busId: bus.id,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ busId: string }>;
}) {
  const { busId } = await params;

  const bus = mockBuses.find((b) => b.id === busId);
  if (!bus) notFound();

  return <ConfirmBusClient busId={busId} />;
}
