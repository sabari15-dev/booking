import { notFound } from "next/navigation";
import ConfirmTrainClient from "./ConfirmTrainClient";
import { mockTrainDetails } from "../../data/mockTrainDetails";

/* ✅ REQUIRED for output: export */
export function generateStaticParams() {
  return Object.keys(mockTrainDetails).map((trainId) => ({
    trainId,
  }));
}

interface Props {
  params: Promise<{
    trainId: string;
  }>;
}

export default async function ConfirmTrainPage({ params }: Props) {
  const { trainId } = await params; // ✅ REQUIRED

  const train = mockTrainDetails[trainId];

  if (!train) {
    notFound();
  }

  return <ConfirmTrainClient train={train} />;
}
