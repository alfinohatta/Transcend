import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import Link from "next/link";

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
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
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );
  }

const pricingTiers = [
  {
    name: "Specimen",
    price: "$15,000",
    period: "/asset",
    description: "For a single, 'ground-truth' digital asset. An artifact of reality, captured and reconstructed with scientific rigor.",
    features: [
      "1 Archival-Grade Digital Asset",
      "Sub-Micron Topographical Accuracy",
      "16K UDIM Texture Set with Full BRDF Maps",
      "Spectral Lighting & Caustics Render",
      "Formalized Asset Scoping & Definition",
      "Perpetual Use & IP License",
    ],
    isPopular: false,
    buttonText: "Acquire Specimen",
  },
  {
    name: "Biosphere",
    price: "$75,000",
    period: "/project",
    description: "For a complete, self-contained digital ecosystem, where every asset is contextually and physically aware of the others.",
    features: [
      "Up to 5 Interrelated, 'World-Ready' Assets",
      "Biometrically-Scanned Digital Avatars",
      "Proprietary Volumetric Shader Suite",
      "Real-Time Path-Tracing Optimization",
      "Iterative Scoping & Environmental Design",
      "Full Project IP & Derivative Rights",
    ],
    isPopular: true,
    buttonText: "Simulate Your World",
  },
  {
    name: "Continuum",
    price: "Retainer",
    period: "",
    description: "A deep, symbiotic partnership. We become your dedicated digital reality architects and R&D division.",
    features: [
      "End-to-End World Simulation & Asset Creation",
      "Custom Procedural Generation & AI Tooling",
      "Complete Source Code & IP Transfer",
      "Embedded Physics & Rendering Research Team",
      "Direct Engine Integration & API Support",
      "Binding Non-Disclosure & Exclusivity",
    ],
    isPopular: false,
    buttonText: "Initiate Partnership",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">Valuation</span>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            A Valuation of Digital Veracity
          </h2>
          <p className="text-lg text-muted-foreground">
            Our pricing is a direct reflection of the computational and intellectual capital required to simulate reality. This is an investment in digital assets that are not merely seen, but are empirically validated.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-12">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col transition-all hover:shadow-2xl hover:-translate-y-2 ${tier.isPopular ? 'border-primary ring-2 ring-primary' : 'bg-background'}`}>
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-6">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  <span className="text-lg text-muted-foreground">{tier.period}</span>
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <CheckIcon className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={tier.isPopular ? 'default' : 'outline'}>
                  <Link href="#contact">{tier.buttonText}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
