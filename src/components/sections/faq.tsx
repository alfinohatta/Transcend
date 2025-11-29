"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
    {
        question: "How do you define 'Physically-Based Rendering' beyond the standard PBR workflow?",
        answer: "For us, PBR is the baseline, not the goal. Our methodology, 'Physics-Based Simulation,' goes deeper. It involves spectral rendering to simulate how different wavelengths of light interact with a material, rather than just RGB. We model the index of refraction, absorption, and scattering coefficients for our materials, ensuring they respond accurately to any conceivable lighting, including non-visible spectra. It's about simulating the actual physics, not just mimicking its effects.",
      },
  {
    question: "What is your strategy for optimizing assets with millions of polygons for real-time applications?",
    answer: "Our optimization is an algorithmic discipline. We use advanced quad-tree and octree structures to create hierarchical levels of detail (HLODs) that are streamed in and out based on camera proximity and screen-space percentage. Our proprietary mesh-decimation algorithms are curvature-aware, preserving silhouette integrity even at very low polygon counts. We then bake multi-resolution normal and displacement maps from the source geometry, allowing a 10,000-polygon model to display the fidelity of a 10-million-polygon sculpt in real time.",
  },
  {
    question: "What are 'UDIMs' and why are they insufficient for your texture resolution needs?",
    answer: "UDIMs are a step in the right direction, allowing for multiple texture tiles per asset. However, we've moved to a procedural, resolution-independent texturing pipeline. We don't store flat bitmap textures. Instead, we store a procedural graph of operations in software like Substance Designer. This allows us to re-render our textures at any resolution—16K, 32K, or higher—on demand. This 'texture calculus' ensures our assets are future-proofed against any display technology.",
  },
  {
    question: "How do you simulate 'sub-surface scattering' for something as complex as human skin?",
    answer: "Our digital skin is a multi-layered simulation. We don't use a single SSS shader; we use a stack of them. There's a layer for the epidermis, the dermis, and the subdermal tissue, each with its own unique scattering properties, blood vessel maps, and response to light. We use a Monte Carlo path-tracing approach to accurately model the light diffusion through these layers, which is what gives our digital humans their startlingly lifelike warmth and translucency.",
  },
  {
    question: "Explain your 'high-poly' to 'low-poly' baking process. What data are you capturing?",
    answer: "The term 'baking' belies the complexity. It's more of a 'knowledge transfer.' From our high-poly (often 100M+ polygons) sculpt, we don't just bake a normal map. We capture a suite of utility maps: position maps, curvature maps, ambient occlusion, thickness maps, and material ID masks. This data 'informs' our procedural texturing process, allowing us to, for example, place dust and wear in occluded crevices or create edge highlights on sharp corners automatically and realistically. The low-poly model becomes a canvas that is 'painted' by the data from the high-poly source.",
  },
  {
    question: "How do you source your material data for texturing?",
    answer: "We operate a dedicated material scanning lab. Using cross-polarized photography and photometric stereo techniques, we capture the albedo (base color), specular roughness, and normal map data from physical material samples under controlled lighting. This provides us with the 'ground truth' for our digital shaders. For more complex materials, we use a gonioreflectometer to measure the full Bidirectional Reflectance Distribution Function (BRDF), ensuring our digital counterparts are physically indistinguishable from the real thing."
  }
];

export default function FaqSection() {
  
  return (
    <section id="faq" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">Technical Annex</span>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Deconstructing Digital Reality
          </h2>

          <p className="text-lg text-muted-foreground">
            A curated selection of inquiries into the core scientific and artistic methodologies that define our pursuit of absolute realism.
          </p>
        </div>
        <div className="mt-12 mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-left">{item.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
