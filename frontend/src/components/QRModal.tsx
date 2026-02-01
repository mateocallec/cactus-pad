import { QRCodeSVG } from 'qrcode.react';
import { Share2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QRModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export function QRModal({ isOpen, onClose, url }: QRModalProps) {
  const canShare = typeof navigator !== 'undefined' && 'share' in navigator;

  const handleShare = async () => {
    if (canShare) {
      try {
        await navigator.share({
          title: 'Cactus Pad',
          text: 'Check out this pad on Cactus Pad',
          url: url,
        });
      } catch (err) {
        // User cancelled or share failed
        console.log('Share cancelled or failed');
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Share this Pad</DialogTitle>
        </DialogHeader>
        
        <div className="flex flex-col items-center py-6">
          <div className="p-4 bg-white rounded-lg">
            <QRCodeSVG 
              value={url} 
              size={200}
              bgColor="#ffffff"
              fgColor="#240010"
              level="M"
            />
          </div>
          
          <p className="text-muted-foreground text-sm mt-4 text-center break-all px-4">
            {url}
          </p>
          
          {canShare && (
            <Button 
              onClick={handleShare} 
              className="mt-4 glow-primary"
              variant="default"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
