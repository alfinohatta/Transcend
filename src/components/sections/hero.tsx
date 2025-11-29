import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="home" className="relative h-[90vh] min-h-[700px] w-full bg-background">
      <div className="absolute inset-0 bg-background" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl">
              Digital Verisimilitude: The Quantum Frontier of 3D Artistry.
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Transcend3D is a bleeding-edge digital atelier where computational physics and fine art converge. We don't merely simulate reality; we deconstruct its fundamental properties and rebuild it, pixel by pixel. Through photon-accurate light transport algorithms, sub-micron surface detailing, and computationally intensive, multi-layered material shaders, we forge digital assets that possess an undeniable, empirical sense of presence.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link href="#services">Explore Our Services</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link href="#about">Discover Our Craft</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
