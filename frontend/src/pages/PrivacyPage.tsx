import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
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
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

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
              1. Information We Collect
            </h2>
            <p>
              Cactus Pad is built to collect as little information as possible.
              We only store what is strictly necessary for the service to work.
            </p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Pad content that you voluntarily write</li>
              <li>
                Pad identifiers and metadata (slug, creation date, last update,
                expiration)
              </li>
              <li>
                Password hashes for protected pads (passwords are never stored
                in plain text)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              2. How We Use Your Information
            </h2>
            <p>The information we store is used exclusively to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Display and update pads you access</li>
              <li>
                Synchronize pad content in real time between connected clients
              </li>
              <li>Enforce password protection when you choose to enable it</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              3. Data Storage and Security
            </h2>
            <p>
              Pad data is stored on our servers using a database backend. When a
              pad is password-protected, the password is hashed using a secure
              one-way hashing algorithm (Argon2).
            </p>
            <p>
              We cannot recover your password, and losing it means losing access
              to the protected pad.
            </p>
            <p>
              Communication between your browser and the server happens over
              WebSocket connections. When served over HTTPS, WebSocket Secure
              (WSS) is used.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              4. Data Retention
            </h2>
            <p>
              Pads are stored until they expire or are deleted. Once a pad
              expires, its content and associated metadata are permanently
              removed from our database.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              5. Cookies and Tracking
            </h2>
            <p>
              Cactus Pad does not use tracking cookies. We do not run analytics
              software that profiles users. We do not sell or share data with
              third parties.
            </p>
            <p>
              Session storage in your browser may be used locally to remember
              pad access information, including passwords, but this data never
              leaves your device unless you explicitly send it to the server.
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
            <Link to="/privacy" className="text-foreground">
              Privacy
            </Link>
            <Link
              to="/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
