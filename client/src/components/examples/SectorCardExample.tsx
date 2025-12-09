import SectorCard from "../SectorCard";
import { Building2 } from "lucide-react";

export default function SectorCardExample() {
  return (
    <div className="p-8 bg-background">
      <SectorCard
        icon={Building2}
        title="Contracting Sector"
        description="General contracting, construction, finishing, restoration, infrastructure, and roads."
        onClick={() => console.log("Sector clicked")}
      />
    </div>
  );
}
