import { Building, Shield, Scale, BookOpen, Landmark, Plane, GraduationCap, Trophy } from "lucide-react";

// todo: remove mock functionality - replace with actual client logos
const clients = [
  { id: 1, name: "Ministry of Interior", icon: Shield },
  { id: 2, name: "Ministry of Defense", icon: Shield },
  { id: 3, name: "Ministry of Justice", icon: Scale },
  { id: 4, name: "Ministry of Higher Education", icon: BookOpen },
  { id: 5, name: "Ministry of Finance", icon: Landmark },
  { id: 6, name: "Royal Saudi Air Force", icon: Plane },
  { id: 7, name: "King Saud University", icon: GraduationCap },
  { id: 8, name: "Al-Nassr FC", icon: Trophy },
  { id: 9, name: "Al-Hilal FC", icon: Trophy },
  { id: 10, name: "Al-Riyadh FC", icon: Trophy },
  { id: 11, name: "Princess Noura University", icon: GraduationCap },
  { id: 12, name: "King Abdulaziz University", icon: GraduationCap },
];

export default function ClientsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30" data-testid="section-clients">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Trusted By
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Valued Clients
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Serving government institutions and private organizations across Saudi Arabia
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {clients.map((client) => (
            <div
              key={client.id}
              className="group flex flex-col items-center justify-center p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-all cursor-pointer"
              data-testid={`client-${client.id}`}
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3 transition-all group-hover:bg-accent/10 group-hover:scale-110">
                <client.icon className="h-8 w-8 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <span className="text-xs text-center text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
