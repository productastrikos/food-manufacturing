import BiscuitPlant from "./digitalTwins/BiscuitPlant";
import CakePlant from "./digitalTwins/CakePlant";
// import LaminatedPastryTwin from "./digitalTwins/LaminatedPastryTwin";
// import FlourMillTwin from "./digitalTwins/FlourMillTwin";
// import DairyTwin from "./digitalTwins/DairyTwin";
// import RuskTwin from "./digitalTwins/RuskTwin";

interface Props {
  lineId: string;
}

export default function DigitalTwinLoader({ lineId }: Props) {
  switch (lineId) {
    case "biscuit":
      return <BiscuitPlant />;
    case "cake":
      return <CakePlant />;
    case "laminatedPastry":
      //   return <LaminatedPastryTwin />;
      return <BiscuitPlant />;
    case "flourMill":
      //   return <FlourMillTwin />;
      return <BiscuitPlant />;
    case "dairy":
      //   return <DairyTwin />;
      return <BiscuitPlant />;
    case "rusk":
      //   return <RuskTwin />;
      return <BiscuitPlant />;
    default:
      return null;
  }
}
