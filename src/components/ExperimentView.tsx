import { Experiment } from "../types";
import PlaceholderSim from "./simulations/PlaceholderSim";
import VernierCalliperSim from "./simulations/VernierCalliperSim";
import BoylesLawSim from "./simulations/BoylesLawSim";
import SimplePendulumSim from "./simulations/SimplePendulumSim";
import MicrometerSim from "./simulations/MicrometerSim";
import CircuitSim from "./simulations/CircuitSim";
import OpticsSim from "./simulations/OpticsSim";
import CalorimetrySim from "./simulations/CalorimetrySim";
import MetreBridgeSim from "./simulations/MetreBridgeSim";
import PotentiometerSim from "./simulations/PotentiometerSim";
import LogicGateSim from "./simulations/LogicGateSim";

interface ExperimentViewProps {
  experiment: Experiment;
}

export default function ExperimentView({ experiment }: ExperimentViewProps) {
  // Render specific simulation based on experiment ID
  const renderSimulation = () => {
    switch (experiment.id) {
      case "1":
        return <VernierCalliperSim experiment={experiment} />;
      case "2":
        return <MicrometerSim experiment={experiment} />;
      case "10":
        return <SimplePendulumSim experiment={experiment} />;
      case "21.1":
      case "21.2":
        return <OpticsSim experiment={experiment} />;
      case "23":
      case "24":
        return <BoylesLawSim experiment={experiment} />;
      case "25":
      case "26":
      case "27":
      case "28":
      case "29":
      case "30":
        return <CalorimetrySim experiment={experiment} />;
      case "31":
      case "32":
        return <MetreBridgeSim experiment={experiment} />;
      case "33":
      case "34":
        return <PotentiometerSim experiment={experiment} />;
      case "35":
      case "36":
        return <CircuitSim experiment={experiment} />;
      case "37":
        return <LogicGateSim experiment={experiment} />;
      default:
        return <PlaceholderSim experiment={experiment} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
       {renderSimulation()}
    </div>
  );
}
