import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions - SD Language Nexus | User Agreement',
  description: 'Read the terms and conditions for using SD Language Nexus services. Learn about course enrollment, user conduct, certifications, and our policies.',
  keywords: 'terms and conditions, user agreement, language course terms, SD Language Nexus policies',
};

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold tracking-tight mb-8 animate-fade-in-up">
              Terms and Conditions
            </h1>
            
            <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
              <div className="animate-fade-in-up animate-delay-100">
                <p className="text-muted-foreground text-lg mb-8">
                  Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using SD Language Nexus's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our services.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">2. Services Description</h2>
                <p className="text-muted-foreground">
                  SD Language Nexus provides language learning courses, eLearning materials, and certification preparation programs. We offer training in 10+ global languages including Spanish, French, German, Japanese, Korean, Mandarin, and more.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">3. User Accounts</h2>
                <p className="text-muted-foreground mb-4">
                  To access certain features, you must create an account. You are responsible for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Maintaining the confidentiality of your account credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                  <li>Providing accurate and complete information</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-4">4. Course Enrollment and Payment</h2>
                <p className="text-muted-foreground mb-4">
                  When you enroll in a course:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Payment must be completed before accessing course materials</li>
                  <li>Course fees are non-refundable except as stated in our Refund Policy</li>
                  <li>You gain access to course materials for the duration specified</li>
                  <li>Prices are subject to change without prior notice</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-4">5. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All course materials, content, and resources provided by SD Language Nexus are protected by copyright and intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">6. User Conduct</h2>
                <p className="text-muted-foreground mb-4">
                  You agree not to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Share your account credentials with others</li>
                  <li>Download or distribute course materials without permission</li>
                  <li>Use the platform for any illegal purposes</li>
                  <li>Harass or abuse other users or instructors</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-4">7. Certifications</h2>
                <p className="text-muted-foreground">
                  Certificates are issued upon successful completion of courses and assessments. Certificates are digital and can be verified through our platform. We do not guarantee acceptance of our certificates by third parties.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">8. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  SD Language Nexus shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">9. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. We will notify users of any material changes via email or platform notification. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">10. Contact Information</h2>
                <p className="text-muted-foreground">
                  For questions about these Terms and Conditions, please contact us at:
                </p>
                <div className="bg-muted p-6 rounded-lg mt-4">
                  <p className="font-medium">SD Language Nexus</p>
                  <p className="text-muted-foreground">78 Vijay Nagar, Indore, Madhya Pradesh, India</p>
                  <p className="text-muted-foreground">Email: info@sdlanguagenexus.com</p>
                  <p className="text-muted-foreground">Phone: +91 7389933885</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
