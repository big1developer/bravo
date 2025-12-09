import SectorsSection from "@/components/SectorsSection";

export default function Sectors() {
  return (
    <main className="pt-20">
      <div className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Sectors</h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            Comprehensive contracting and maintenance solutions across multiple industries
          </p>
        </div>
      </div>
      <SectorsSection showAll={true} />
    </main>
  );
}
