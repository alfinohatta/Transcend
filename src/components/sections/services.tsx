import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

function PaletteIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    );
}

function BotIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    );
}

function BlocksIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="3" y="3" rx="1" />
      </svg>
    );
}

function CodeIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
}

const services = [
  {
    icon: PaletteIcon,
    title: "Asset Cryogenesis: Sub-Zero Fidelity Modeling",
    description: "Our digital assets are not merely 'made'; they are cryogenically frozen moments of reality. We employ volumetric scanning and procedural geometry to construct models with sub-atomic precision. Every asset is a dataset, complete with multi-layered 16K UDIM textures and physically-derived material properties, ready for forensic-level inspection.",
  },
  {
    icon: BotIcon,
    title: "Digital Consciousness: Biometric Avatars",
    description: "We synthesize digital beings, not characters. Our process begins with medical-grade anatomical scans, layered with multi-spectral skin shaders that simulate blood flow, melanin distribution, and subdermal light diffusion. The result is a digital human with a tangible, biological presence, capable of conveying micro-expressions that elicit genuine empathy.",
  },
  {
    icon: BlocksIcon,
    title: "World Simulation: Procedural Ecologies",
    description: "We don't just build scenes; we simulate ecosystems. From the precise physics of wind erosion on a mountain range to the biological growth patterns of a forest floor, our environments are living, breathing systems. We use procedural generation governed by scientific principles to craft worlds of infinite detail and emergent complexity.",
  },
  {
    icon: CodeIcon,
    title: "Real-Time Path Tracing & Deployment",
    description: "We architect the platforms that make the impossible interactive. Leveraging proprietary advancements in WebGPU and our custom-built rendering engines, we deliver real-time path-traced experiences directly to any browser. This is not a game engine; it's a real-time window into a simulated reality, with uncompromised lighting and material fidelity.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">Our Disciplines</span>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            The Applied Science of Digital Creation
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide a spectrum of services dedicated to the scientific pursuit of realism. Each discipline is a gateway to deconstructing and rebuilding a facet of reality with uncompromising precision and artistry.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center p-6 transition-all hover:shadow-lg hover:-translate-y-1 bg-secondary">
              <CardHeader className="items-center p-0">
                <div className="mb-4 rounded-full bg-background p-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mb-2 text-xl font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
