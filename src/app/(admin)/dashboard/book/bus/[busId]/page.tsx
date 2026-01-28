import BusDetailsWrapper from "./BusDetailsWrapper";
import { mockBuses } from "../mockBuses";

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

  return <BusDetailsWrapper busId={busId} />;
}
