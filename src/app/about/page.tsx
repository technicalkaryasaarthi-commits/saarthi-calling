import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackButton } from "@/components/ui/back-button";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20 px-4 md:px-8">
        <BackButton className="mb-8" />
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-6">About Saarthi Calling</h1>
          <p className="text-muted-foreground mb-8">
            Saarthi Calling is a 1-tap calling & lead follow-up CRM built for telecallers, agents, and field teams.
          </p>
          <p className="text-muted-foreground mb-8">
            Powered by Karya Saarthi, we help businesses close more deals with click-to-call dialing, automated
            WhatsApp follow-ups, and a visual deal pipeline.
          </p>
          <div className="rounded-2xl border border-border bg-card p-8">
            <h3 className="font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground">
              To make every call count and ensure no lead ever slips through the cracks.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
