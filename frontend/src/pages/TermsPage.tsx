import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="py-4 px-6 border-b border-border">
        <div className="container mx-auto flex items-center justify-between">
          <Logo size="lg" />
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>
            Last updated:{' '}
            {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using Cactus Pad, you agree to these Terms of
              Service. If you do not agree with these terms, you must not use
              the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              2. Description of the Service
            </h2>
            <p>
              Cactus Pad is a real-time text sharing service that allows users
              to create and edit text pads identified by a URL slug. Pads may be
              shared publicly or protected with a password.
            </p>
            <p>
              Pads are created automatically when accessed and may be updated in
              real time by multiple connected clients.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              3. User Responsibilities
            </h2>
            <p>
              You are solely responsible for the content you create, store, or
              share using Cactus Pad.
            </p>
            <p>You agree not to use the service to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Share illegal content or engage in unlawful activities</li>
              <li>Violate intellectual property or privacy rights</li>
              <li>Distribute malware, malicious code, or exploit attempts</li>
              <li>Abuse or overload the service intentionally</li>
              <li>Attempt to bypass security or access restricted systems</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              4. Content Moderation
            </h2>
            <p>
              Cactus Pad does not actively monitor or review pad content.
              However, we reserve the right to remove or disable access to any
              pad that violates these Terms or applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              5. Availability and Changes
            </h2>
            <p>
              The service is provided on a best-effort basis. We may modify,
              suspend, or discontinue any part of the service at any time
              without prior notice.
            </p>
            <p>
              We do not guarantee uninterrupted availability or permanent
              storage of any pad.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              6. No Warranty
            </h2>
            <p>
              Cactus Pad is provided "as is" and "as available", without
              warranties of any kind, express or implied.
            </p>
            <p>
              We do not guarantee the accuracy, reliability, or security of the
              service, nor the preservation of any content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              7. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, Cactus Pad shall not be
              liable for any direct or indirect damages resulting from the use
              or inability to use the service, including data loss.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              8. Changes to These Terms
            </h2>
            <p>
              We may update these Terms of Service at any time. Continued use of
              the service after changes take effect constitutes acceptance of
              the updated terms.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-border mt-12">
        <div className="container mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Cactus Pad. Released under the{' '}
            <Link
              to="https://patriotlicense.org/"
              className="hover:text-foreground transition-colors"
              target="_blank"
            >
              <u>French Patriot License</u>
            </Link>
            .
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link to="/terms" className="text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
