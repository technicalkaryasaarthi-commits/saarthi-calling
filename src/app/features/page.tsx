import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function Features() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-6">Features</h1>
          <p className="text-muted-foreground mb-8">Explore everything Saarthi Calling has to offer.</p>
          <div className="space-y-6">
            {[
              "1-Tap Smart Calling & Call Logs",
              "Zero-Miss Follow-Up Engine",
              "Visual Lead & Deal Pipeline",
              "Property / Catalog & Client Matching",
              "Team & Partner Network Sync",
              "Site & Client Visit Tracking",
            ].map((f) => (
              <div key={f} className="p-4 rounded-xl border border-border bg-card">
                <span className="text-accent font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
