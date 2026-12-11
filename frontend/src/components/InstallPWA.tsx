import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

export default function InstallPWA() {
  const [supportsPWA, setSupportsPWA] = useState(false);
  const [promptInstall, setPromptInstall] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIOSDevice);

    // Check if already installed
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone) return;

    const handler = (e: any) => {
      e.preventDefault();
      setSupportsPWA(true);
      setPromptInstall(e);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // If it's iOS, show the banner anyway since iOS doesn't fire the event
    if (isIOSDevice) {
      setShowBanner(true);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const onClickInstall = (evt: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    evt.preventDefault();
    if (!promptInstall) return;
    promptInstall.prompt();
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 z-50 bg-white border border-brand-border shadow-2xl rounded-2xl p-4 flex items-center justify-between gap-4 animate-slide-up">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-brand-navy rounded-lg text-white">
          <Download size={20} />
        </div>
        <div>
          <h4 className="font-bold text-brand-navy text-sm">Install Data Obits</h4>
          <p className="text-xs text-brand-muted">Add to your home screen for quick access.</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {isIOS ? (
          <p className="text-xs text-brand-blue font-bold bg-brand-pale px-2 py-1 rounded">
            Tap 'Share' then 'Add to Home Screen'
          </p>
        ) : (
          <button 
            onClick={onClickInstall}
            className="btn-primary py-1.5 px-4 text-xs font-bold whitespace-nowrap"
          >
            Install
          </button>
        )}
        <button onClick={() => setShowBanner(false)} className="text-gray-400 hover:text-red-500">
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
