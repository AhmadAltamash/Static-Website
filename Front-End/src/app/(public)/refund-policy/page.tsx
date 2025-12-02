import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy - SD Language Nexus | Course Refunds',
  description: 'Understand SD Language Nexus refund policy for language courses. Learn about eligibility, process, and timelines for course refunds.',
  keywords: 'refund policy, course refund, money back guarantee, SD Language Nexus refund, cancellation policy',
};

export default function RefundPolicyPage() {
  return (
    <div className="flex flex-col">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold tracking-tight mb-8 animate-fade-in-up">
              Refund Policy
            </h1>
            
            <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
              <div className="animate-fade-in-up animate-delay-100">
                <p className="text-muted-foreground text-lg mb-8">
                  Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">1. Refund Eligibility</h2>
                <p className="text-muted-foreground mb-4">
                  At SD Language Nexus, we strive to provide high-quality language education. Refunds may be requested under the following conditions:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Request made within 7 days of course enrollment</li>
                  <li>Less than 20% of course content has been accessed</li>
                  <li>No certificates have been issued</li>
                  <li>Technical issues preventing course access (verified by our team)</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-4">2. Non-Refundable Items</h2>
                <p className="text-muted-foreground mb-4">
                  The following are not eligible for refunds:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Courses completed or substantially accessed (more than 20%)</li>
                  <li>Certification exam fees</li>
                  <li>Physical study materials already shipped</li>
                  <li>One-on-one tutoring sessions already conducted</li>
                  <li>Promotional or discounted courses (unless otherwise stated)</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-4">3. Refund Process</h2>
                <p className="text-muted-foreground mb-4">
                  To request a refund:
                </p>
                <ol className="list-decimal pl-6 text-muted-foreground space-y-2">
                  <li>Contact us at info@sdlanguagenexus.com with your order details</li>
                  <li>Provide a reason for the refund request</li>
                  <li>Our team will review your request within 3-5 business days</li>
                  <li>If approved, refunds will be processed within 7-10 business days</li>
                  <li>Refunds will be issued to the original payment method</li>
                </ol>

                <h2 className="text-2xl font-bold mt-8 mb-4">4. Partial Refunds</h2>
                <p className="text-muted-foreground">
                  In certain situations, partial refunds may be granted at our discretion. This includes cases where a portion of the course has been completed or specific circumstances warrant a partial refund.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">5. Course Cancellation by SD Language Nexus</h2>
                <p className="text-muted-foreground">
                  If we cancel a course due to insufficient enrollment or other reasons, you will receive a full refund or the option to transfer to another course of equal value.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">6. Technical Issues</h2>
                <p className="text-muted-foreground">
                  If you experience technical difficulties accessing course content, please contact our support team immediately. We will work to resolve the issue. Refunds for technical issues will only be considered if we cannot resolve the problem within a reasonable timeframe.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">7. Subscription Services</h2>
                <p className="text-muted-foreground">
                  For subscription-based services, you may cancel at any time. Refunds for the current billing period will be prorated based on usage. No refunds will be provided for previous billing periods.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">8. Dispute Resolution</h2>
                <p className="text-muted-foreground">
                  If you disagree with our refund decision, you may escalate the matter by contacting our management team. We will review your case and provide a final decision within 15 business days.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">9. Changes to Refund Policy</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify this refund policy at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after changes constitutes acceptance of the new policy.
                </p>

                <h2 className="text-2xl font-bold mt-8 mb-4">10. Contact Information</h2>
                <p className="text-muted-foreground mb-4">
                  For refund requests or questions about this policy, please contact us:
                </p>
                <div className="bg-muted p-6 rounded-lg">
                  <p className="font-medium">SD Language Nexus</p>
                  <p className="text-muted-foreground">78 Vijay Nagar, Indore, Madhya Pradesh, India</p>
                  <p className="text-muted-foreground">Email: info@sdlanguagenexus.com</p>
                  <p className="text-muted-foreground">Phone: +91 7389933885</p>
                  <p className="text-muted-foreground">Business Hours: 24/7</p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6 rounded-lg mt-8">
                  <p className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                    💡 Need Help?
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 text-sm">
                    Before requesting a refund, please contact our support team. We're committed to resolving any issues and ensuring your satisfaction with our courses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
