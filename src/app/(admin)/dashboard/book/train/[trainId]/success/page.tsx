import { notFound } from "next/navigation";
import { mockTrainDetails } from "../../data/mockTrainDetails";
import TrainSuccessClient from "./TrainSuccessClient";

export function generateStaticParams() {
  return Object.keys(mockTrainDetails).map((trainId) => ({
    trainId,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ trainId: string }>;
}) {
  const { trainId } = await params;

  const train = mockTrainDetails[trainId];
  if (!train) notFound();

  return <TrainSuccessClient train={train} />;
}
