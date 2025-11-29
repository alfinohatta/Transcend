export default function AboutSection() {
  return (
    <section id="about" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-24">
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">Our Manifesto</span>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                The Physics of Belief
              </h2>
            </div>
            <p className="text-lg text-muted-foreground">
              Our work is a crusade against the 'uncanny valley.' We operate on the belief that true digital realism is not an artistic impression but a scientific conclusion. It is achieved by simulating the universe from first principles. We are a synod of world-class 3D physicists, rendering architects, and material scientists who treat every digital asset as a formal proof of reality.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mandate is to encode the subtle, chaotic, and beautiful imperfections of the physical world into data. We don't approximate; we calculate. From the anisotropic sheen of brushed metal derived from its micro-facets to the volumetric light scattering in a dusty room, our obsession is with absolute, verifiable authenticity. We are authoring the foundational grammar for a metaverse where 'virtual' is no longer a qualifier.
            </p>
          </div>
          <div className="space-y-6">
             <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">Our Axioms</span>
              <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl">
                The Pillars of Digital Materiality
              </h3>
            </div>
            <ul className="space-y-4 text-lg text-muted-foreground">
              <li className="flex items-start">
                <span className="mr-3 mt-1 h-2 w-2 rounded-full bg-primary" />
                <div><strong className="font-semibold text-foreground">Ground-Truth Reality Capture:</strong> We build from empirical data. Our process begins with capturing the Bidirectional Reflectance Distribution Function (BRDF) of real-world materials, ensuring our digital shaders react to light with quantum-level accuracy.</div>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1 h-2 w-2 rounded-full bg-primary" />
                <div><strong className="font-semibold text-foreground">Algorithmic & Artistic Synthesis:</strong> Our studio is a laboratory. We fuse the intuitive genius of master artists with the rigor of our proprietary path-tracing renderers and procedural generation frameworks. Art directs, and physics validates.</div>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1 h-2 w-2 rounded-full bg-primary" />
                <div><strong className="font-semibold text-foreground">First-Principle Optimization:</strong> Performance is not an afterthought; it's a law of digital physics. We architect our assets with sophisticated Level of Detail (LOD) hierarchies and memory-efficient data structures, ensuring fluid real-time interaction without compromising an ounce of fidelity.</div>
              </li>
               <li className="flex items-start">
                <span className="mr-3 mt-1 h-2 w-2 rounded-full bg-primary" />
                <div><strong className="font-semibold text-foreground">Archival-Grade Digital Provenance:</strong> We create assets for perpetuity. Built with resolution-independent methodologies and forward-compatible material definitions, our work is designed to remain pristine and relevant for future, as-yet-unimagined rendering paradigms.</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
