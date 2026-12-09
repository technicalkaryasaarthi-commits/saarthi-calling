import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function HowItWorks() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-6">How It Works</h1>
          <p className="text-muted-foreground mb-10">From first dial to closed deal in four simple steps.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { n: "01", t: "Import Leads", d: "Upload leads or sync from your existing CRM." },
              { n: "02", t: "One-Tap Dial", d: "Click to call with auto-disposition tracking." },
              { n: "03", t: "Auto Follow-Up", d: "WhatsApp reminders so no lead goes cold." },
              { n: "04", t: "Close Deals", d: "Track pipeline and win more business." },
            ].map((s) => (
              <div key={s.n} className="p-6 rounded-2xl border border-border bg-card">
                <span className="text-2xl font-bold text-primary">{s.n}</span>
                <h3 className="mt-2 font-bold text-foreground">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
