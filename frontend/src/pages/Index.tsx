import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, Share2, Clock, ArrowRight } from 'lucide-react';
import { DOMAIN, USE_TLS, FRONTEND_PORT } from '@/config/env';

export default function Index() {
  const [slug, setSlug] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validateSlug = (value: string) => {
    const validPattern = /^[a-zA-Z0-9_-]*$/;
    return validPattern.test(value);
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (validateSlug(value)) {
      setSlug(value);
      setError('');
    } else {
      setError('Only letters, numbers, hyphens, and underscores are allowed');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (slug.trim()) {
      navigate(`/${slug}`);
    }
  };

  const features = [
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Password Protection',
      description:
        'Encrypt your pads with a password. Only people with the password can view the content.',
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: 'Instant Sharing',
      description:
        'Share your pad via QR code or direct link. No account needed, just create and share.',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Real-time Sync',
      description:
        'Changes sync instantly across all connected devices. Perfect for collaboration.',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="py-4 px-6 border-b border-border">
        <div className="container mx-auto flex items-center justify-between">
          <Logo size="lg" />
          <nav className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-6">
            <img
              className="w-10 h-10 text-primary"
              src="/logo-192x192.png"
              alt="Logo"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Simple. Secure. <span className="text-primary">Sharp.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Create instant, shareable text pads with optional password
            protection. No sign-up required. Just pick a name and start typing.
          </p>

          {/* Slug Input */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  {(USE_TLS == true || USE_TLS === 'true' ? 'https' : 'http') +
                    '://' +
                    DOMAIN ||
                    'localhost' +
                      ((parseInt(FRONTEND_PORT) == 80 &&
                        (USE_TLS == false || USE_TLS === 'false')) ||
                      (parseInt(FRONTEND_PORT) == 443 &&
                        (USE_TLS == true || USE_TLS === 'true'))
                        ? ''
                        : ':' + FRONTEND_PORT)}
                  /
                </div>
                <Input
                  type="text"
                  value={slug}
                  onChange={handleSlugChange}
                  placeholder="my-awesome-pad"
                  className="pl-[120px] h-12 text-base"
                  autoFocus
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-12 px-6 glow-primary"
                disabled={!slug.trim()}
              >
                Go
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            {error && (
              <p className="text-destructive text-sm mt-2 text-left">{error}</p>
            )}
          </form>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-border">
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
