import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsOfUse = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-32">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-12">
          Terms Of <span className="text-gradient-gold">Use</span>
        </h1>
        <div className="prose prose-invert max-w-none text-muted-foreground space-y-6 text-lg">
          <p>Last updated: April 13, 2026</p>
          <p>
            Welcome to Soulsync. By accessing our website, you agree to be bound by these Terms of Use. 
            Please read them carefully before using our services.
          </p>
          
          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">1. Acceptance of Terms</h2>
          <p>
            By using Soulsync, you agree to comply with and be bound by these terms. If you do not agree to 
            these terms, please do not use our services.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">2. Description of Service</h2>
          <p>
            Soulsync provides users with access to a library of guided meditations, ambient soundscapes, 
            and mindfulness tools. We reserve the right to modify or discontinue the service at any time.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">3. User Conduct</h2>
          <p>
            You agree to use Soulsync only for lawful purposes. You are prohibited from posting or 
            transmitting any material that is infringing, threatening, false, misleading, or abusive.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">4. Intellectual Property</h2>
          <p>
            All content on Soulsync, including text, graphics, logos, and audio clips, is the property 
            of Soulsync and is protected by international copyright laws.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">5. Limitation of Liability</h2>
          <p>
            Soulsync shall not be liable for any indirect, incidental, special, consequential, or 
            punitive damages resulting from your use of or inability to use the service.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfUse;
