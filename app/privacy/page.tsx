import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NexDrak",
  description: "Read the NexDrak Privacy Policy to understand how we collect, use, and protect your personal data when using our website and services.",
  alternates: { canonical: "https://nexdrak.com/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-24 mt-10 text-foreground">
      <div className="max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
          <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">1. Introduction</h2>
          <p>
            Welcome to NexDrak.com. We respect your privacy and are committed to protecting your personal data.
            This privacy policy will inform you as to how we look after your personal data when you visit our website
            and tell you about your privacy rights and how the law protects you.
          </p>

          <h2 id="cookies" className="text-2xl font-bold mt-8 mb-4">2. Cookies and Tracking Technologies</h2>
          <p>
            We use cookies and browser storage needed to operate the site, maintain signed-in sessions, and remember interface preferences.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Authentication cookies:</strong> Better Auth uses session cookies to keep you signed in and protect access to your account.</li>
            <li><strong>Preference cookies:</strong> Theme and interface preferences, including sidebar state, are stored so they persist between visits.</li>
            <li><strong>Cookie notice preference:</strong> Dismissing the cookie notice is remembered in browser storage and does not create a separate tracking cookie.</li>
          </ul>
          <p>The site does not use application-set advertising or cross-site tracking cookies.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">3. Data Collection</h2>
          <p>
            We collect several different types of information for various purposes to provide and improve our Service to you.
            This may include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Email address</li>
            <li>First name and last name</li>
            <li>Cookies and Usage Data</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">4. Use of Data</h2>
          <p>
            NexDrak uses the collected data for various purposes:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide and maintain the Service</li>
            <li>To notify you about changes to our Service</li>
            <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
            <li>To provide customer care and support</li>
            <li>To provide analysis or valuable information so that we can improve the Service</li>
            <li>To monitor the usage of the Service</li>
            <li>To detect, prevent and address technical issues</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">5. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us by email: <strong>info@nexdrak.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
