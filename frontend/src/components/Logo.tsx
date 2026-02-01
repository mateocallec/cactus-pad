import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="relative">
        <img
          src="/logo-192x192.png"
          alt="Logo"
          className={`${sizeClasses[size]} text-primary transition-all duration-300 group-hover:scale-110`}
        />
        <div className="absolute inset-0 blur-md bg-primary/30 -z-10 group-hover:bg-primary/50 transition-colors" />
      </div>
      {showText && (
        <span
          className={`${textSizeClasses[size]} font-semibold tracking-tight`}
        >
          Cactus<span className="text-primary">Pad</span>
        </span>
      )}
    </Link>
  );
}
