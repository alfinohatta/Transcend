import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import Link from "next/link";

function BriefcaseIcon(props: React.SVGProps<SVGSVGElement>) {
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
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    );
  }
  
  function MapPinIcon(props: React.SVGProps<SVGSVGElement>) {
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
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }

const jobOpenings = [
  {
    title: "Digital Anatomist & Character Physicist",
    location: "Remote (Global)",
    description: "Seeking a master of digital flesh and bone. You will construct photorealistic human avatars from the inside out, focusing on musculoskeletal simulation, accurate skin elasticity, and micro-expression rigging. A deep, almost obsessive, understanding of anatomy and ZBrush is non-negotiable.",
  },
  {
    title: "Senior Light Transport Engineer",
    location: "Remote (CET/EST Timezones)",
    description: "Architect the core of our reality engine. We need a C++ and graphics API (Vulkan, DirectX 12) virtuoso to develop our next-generation, physically-based spectral path tracer. You will be responsible for implementing cutting-edge light transport algorithms and complex material shaders.",
  },
  {
    title: "Lead Pipeline & Automation Scientist",
    location: "New York, NY or Remote",
    description: "Design the nervous system of our studio. As the lead pipeline architect, you will automate the flow of petabytes of data from scan to final render. Your expertise in Python, data orchestration, and asset versioning will enable our artists to work at the speed of thought. You are a force multiplier.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">Join the Crusade</span>
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Architects of the Real
          </h2>
          <p className="text-lg text-muted-foreground">
            We are not a typical studio. We are a research collective of artisans and scientists bound by a shared obsession: to solve for reality. If you are among the best in your field and find the 'good enough' to be unacceptable, you may have a place here.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="flex flex-col transition-all hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">{job.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-2"><BriefcaseIcon className="h-4 w-4" /> Full-time</div>
                    <div className="flex items-center gap-2"><MapPinIcon className="h-4 w-4" /> {job.location}</div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{job.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="#contact">Submit Portfolio</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
