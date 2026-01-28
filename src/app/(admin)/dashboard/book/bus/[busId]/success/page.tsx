import { mockBuses } from "../../mockBuses";
import BusSuccessClient from "./BusSuccessClient";
import { notFound } from "next/navigation";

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

  return <BusSuccessClient bus={bus} />;
}
