import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Loader2 } from "lucide-react";
import { useResumeTracker } from "@/hooks/useResumeTracker";

interface ResumeDownloadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ResumeDownloadModal = ({ open, onOpenChange }: ResumeDownloadModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { downloadResumeWithTracking, isTracking } = useResumeTracker();

  const handleDownload = async (withDetails: boolean) => {
    if (withDetails && email) {
      await downloadResumeWithTracking(email, name);
    } else {
      await downloadResumeWithTracking();
    }
    onOpenChange(false);
    setName("");
    setEmail("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Download Resume 📄
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Want to receive updates about my work? Enter your email to stay connected!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">Name (Optional)</Label>
            <Input
              id="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">Email (Optional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-border"
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <Button
              onClick={() => handleDownload(true)}
              disabled={isTracking}
              className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              {isTracking ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Download className="mr-2 h-4 w-4" />
              )}
              {email ? "Download & Get Updates" : "Download Resume"}
            </Button>
            
            <Button
              variant="ghost"
              onClick={() => handleDownload(false)}
              disabled={isTracking}
              className="text-muted-foreground hover:text-foreground"
            >
              Skip & Download Directly
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeDownloadModal;
