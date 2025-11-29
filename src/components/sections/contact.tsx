"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

function MailIcon(props: React.SVGProps<SVGSVGElement>) {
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
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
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

export default function ContactSection() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Received",
      description: "Thank you for your inquiry. Our team will review your project details and respond shortly to discuss how we can bring your 3D realistic vision to life.",
    });
    // In a real app, you'd handle form submission here.
    (e.target as HTMLFormElement).reset();
  };
  
  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">Engage with Us</span>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Let's Build Your Reality
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you are planning a groundbreaking game, a cinematic experience, or a high-fidelity product visualization, our team is ready to help you achieve the highest level of 3D realism.
          </p>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 rounded-md bg-background p-3">
                <MailIcon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Project & Partnership Inquiries</h3>
                <p className="text-muted-foreground">For new 3D realistic projects and collaborations.</p>
                <a href="mailto:projects@transcend3d.com" className="text-primary hover:underline">projects@transcend3d.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 rounded-md bg-background p-3">
                <BotIcon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Careers & Talent</h3>
                <p className="text-muted-foreground">To join our team of 3D realism experts.</p>
                <a href="mailto:careers@transcend3d.com" className="text-primary hover:underline">careers@transcend3d.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 rounded-md bg-background p-3">
                <CodeIcon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Technical & Pipeline Support</h3>
                <p className="text-muted-foreground">For assistance with our tools and rendering pipelines.</p>
                <a href="mailto:support@transcend3d.com" className="text-primary hover:underline">support@transcend3d.com</a>
              </div>
            </div>
          </div>
          <div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <Input type="text" placeholder="Your Full Name" required className="h-12 text-base bg-background" />
              <Input type="email" placeholder="Your Business Email" required className="h-12 text-base bg-background" />
              <Textarea placeholder="Describe your 3D realistic project or inquiry..." required rows={6} className="text-base bg-background" />
              <Button type="submit" size="lg" className="w-full">Send Inquiry</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
