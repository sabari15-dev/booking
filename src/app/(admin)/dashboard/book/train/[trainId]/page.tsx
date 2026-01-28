import { notFound } from "next/navigation";
import { mockTrainDetails } from "../data/mockTrainDetails";

import TrainHeader from "./components/TrainHeader";
import BoardingStations from "./components/BoardingPoints";
import DroppingStations from "./components/DroppingStations";
import Amenities from "./components/TrainAmenities";
import ImportantInfo from "./components/ImportantInfo";
import CancellationPolicy from "./components/CancellationPolicy";
import FareSummary from "./components/FareSummary";
import WhyBookTrain from "./components/WhyBookTrain";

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

export default async function TrainDetailsPage({ params }: Props) {
  const { trainId } = await params; // ✅ REQUIRED

  const train = mockTrainDetails[trainId];

  if (!train) {
    notFound();
  }

  return (
    <div className="grid grid-cols-[1fr_360px] gap-6">
      <div className="space-y-6">
        <TrainHeader train={train} />
        <BoardingStations points={train.boardingStations} />
        <DroppingStations points={train.droppingStations} />
        <Amenities amenities={train.amenities} />
        <ImportantInfo items={train.importantInfo} />
        <CancellationPolicy rules={train.cancellationPolicy} />
      </div>

      <div className="space-y-6">
        <FareSummary fare={train.fareSummary} trainId={train.id} />
        <WhyBookTrain reasons={train.whyBook} />
      </div>
    </div>
  );
}
