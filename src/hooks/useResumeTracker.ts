import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface TrackResumeOptions {
  event_type: "view" | "download";
  visitor_email?: string;
  visitor_name?: string;
}

export const useResumeTracker = () => {
  const [isTracking, setIsTracking] = useState(false);
  const { toast } = useToast();

  const trackResume = async ({ event_type, visitor_email, visitor_name }: TrackResumeOptions) => {
    setIsTracking(true);
    
    try {
      const { data, error } = await supabase.functions.invoke("resume-notification", {
        body: { event_type, visitor_email, visitor_name },
      });

      if (error) {
        console.error("Error tracking resume:", error);
        toast({
          title: "Error",
          description: "Failed to track resume event",
          variant: "destructive",
        });
        return false;
      }

      console.log("Resume tracked successfully:", data);
      return true;
    } catch (error) {
      console.error("Error tracking resume:", error);
      return false;
    } finally {
      setIsTracking(false);
    }
  };

  const downloadResumeWithTracking = async (visitor_email?: string, visitor_name?: string) => {
    // Track the download
    await trackResume({ event_type: "download", visitor_email, visitor_name });
    
    // Download the resume
    const link = document.createElement("a");
    link.href = "/resume-venkata-teja.pdf";
    link.download = "Venkata_Teja_Resume.pdf";
    link.click();

    if (visitor_email) {
      toast({
        title: "Resume Downloaded! 🎉",
        description: "Check your email for more details!",
      });
    }
  };

  return {
    trackResume,
    downloadResumeWithTracking,
    isTracking,
  };
};
