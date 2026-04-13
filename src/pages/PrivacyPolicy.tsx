import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-32">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-12">
          Privacy <span className="text-gradient-gold">Policy</span>
        </h1>
        <div className="prose prose-invert max-w-none text-muted-foreground space-y-6 text-lg">
          <p>Last updated: April 13, 2026</p>
          <p>
            Your privacy is important to us. This Privacy Policy explains how Soulsync collects, uses, 
            and protects your personal information when you use our services.
          </p>
          
          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you create an account, 
            subscribe to our newsletter, or contact us for support. This may include your name, 
            email address, and usage data.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services, 
            communicate with you, and personalize your experience.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">3. Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety of your personal 
            information. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">4. Sharing of Information</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to outside 
            parties without your consent, except as required by law.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">5. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. 
            Please contact us if you wish to exercise these rights.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
