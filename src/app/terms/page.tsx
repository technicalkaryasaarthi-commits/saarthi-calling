import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackButton } from "@/components/ui/back-button";

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20 px-4 md:px-8">
        <BackButton className="mb-8" />
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-6">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 2026</p>
          <div className="rounded-2xl border border-border bg-card p-8 text-muted-foreground leading-relaxed">
            <p>Welcome to Saarthi Calling. By accessing or using our platform, you agree to these terms.</p>
            <p className="mt-4"><strong>Eligibility:</strong> You must be at least 18 years old to create an account.</p>
            <p className="mt-4"><strong>Use of Service:</strong> Use the platform for lawful purposes only. Do not misuse the dialer for spam or harassment.</p>
            <p className="mt-4"><strong>Accounts:</strong> You are responsible for maintaining the confidentiality of your account credentials.</p>
            <p className="mt-4"><strong>Termination:</strong> We may suspend or terminate accounts that violate these terms.</p>
            <p className="mt-4"><strong>Contact:</strong> support@karyasaarthi.com</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
