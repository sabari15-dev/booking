"use client";

import BusDetailsClient from "./BusDetailsClient";

export default function BusDetailsWrapper({ busId }: { busId: string }) {
  return <BusDetailsClient busId={busId} />;
}
