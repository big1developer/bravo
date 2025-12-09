import ProjectCard from "../ProjectCard";
import projectImage from "@assets/generated_images/construction_equipment_action_shot.png";

export default function ProjectCardExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <ProjectCard
        title="King Fahd Military City"
        client="Ministry of Defense"
        category="Maintenance"
        location="Riyadh"
        image={projectImage}
        onClick={() => console.log("Project clicked")}
      />
    </div>
  );
}
