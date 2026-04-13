import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-32">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-12">
          Cookie <span className="text-gradient-gold">Policy</span>
        </h1>
        <div className="prose prose-invert max-w-none text-muted-foreground space-y-6 text-lg">
          <p>Last updated: April 13, 2026</p>
          <p>
            At Soulsync, we believe in being clear and open about how we collect and use data related to you. 
            In the spirit of transparency, this policy provides detailed information about how and when we use cookies on our Site.
          </p>
          
          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">What is a cookie?</h2>
          <p>
            A cookie is a small file placed onto your device that enables Soulsync features and functionality. 
            For example, cookies enable us to identify your device, secure your access to Soulsync, and even help us 
            know if someone attempts to access your account from a different device.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">How Soulsync uses cookies</h2>
          <p>
            Soulsync uses cookies to provide you with the best experience possible. We use cookies for the following purposes:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Authentication:</strong> To recognize you when you visit our Site.</li>
            <li><strong>Security:</strong> To detect and prevent malicious activity.</li>
            <li><strong>Preferences:</strong> To remember your settings and preferences.</li>
            <li><strong>Performance:</strong> To analyze how our Site is performing.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Managing Cookies</h2>
          <p>
            Most browsers allow you to control cookies through their settings preferences. However, if you limit the 
            ability of websites to set cookies, you may worsen your overall user experience, since it will no longer 
            be personalized to you.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CookiePolicy;
