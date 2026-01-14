import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ResumeEventRequest {
  event_type: "view" | "download";
  visitor_email?: string;
  visitor_name?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { event_type, visitor_email, visitor_name }: ResumeEventRequest = await req.json();
    
    // Get client info
    const userAgent = req.headers.get("user-agent") || "Unknown";
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ipAddress = forwardedFor ? forwardedFor.split(",")[0].trim() : "Unknown";

    console.log(`Resume ${event_type} event received from ${ipAddress}`);

    // Store event in database
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { error: dbError } = await supabase.from("resume_events").insert({
      event_type,
      visitor_email,
      visitor_name,
      ip_address: ipAddress,
      user_agent: userAgent,
    });

    if (dbError) {
      console.error("Database insert error:", dbError);
    }

    // Your email where you want to receive notifications
    const adminEmail = "venkatateja310@gmail.com";
    
    // Send notification to admin (you) using fetch
    const adminEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Portfolio Notifications <onboarding@resend.dev>",
        to: [adminEmail],
        subject: `📄 Resume ${event_type === "download" ? "Downloaded" : "Viewed"}!`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #6366f1;">Resume ${event_type === "download" ? "Download" : "View"} Notification</h1>
            <p style="font-size: 16px; color: #374151;">Someone just ${event_type === "download" ? "downloaded" : "viewed"} your resume!</p>
            
            <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #1f2937;">Visitor Details:</h3>
              <p><strong>Event:</strong> ${event_type === "download" ? "Downloaded Resume" : "Viewed Resume"}</p>
              <p><strong>Name:</strong> ${visitor_name || "Not provided"}</p>
              <p><strong>Email:</strong> ${visitor_email || "Not provided"}</p>
              <p><strong>IP Address:</strong> ${ipAddress}</p>
              <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
              <p><strong>Browser:</strong> ${userAgent}</p>
            </div>
            
            <p style="color: #6b7280; font-size: 14px;">Check your admin dashboard for more analytics.</p>
          </div>
        `,
      }),
    });

    console.log("Admin notification sent:", await adminEmailResponse.json());

    // If visitor provided email, send them a thank you email
    if (visitor_email) {
      const visitorEmailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Venkata Teja <onboarding@resend.dev>",
          to: [visitor_email],
          subject: "Thanks for checking out my resume! 🎉",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h1 style="color: #6366f1;">Thanks for your interest${visitor_name ? `, ${visitor_name}` : ""}!</h1>
              
              <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                Thank you for ${event_type === "download" ? "downloading" : "viewing"} my resume! I appreciate you taking the time to learn more about my background and experience.
              </p>
              
              <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 25px; border-radius: 12px; margin: 25px 0; text-align: center;">
                <h2 style="color: white; margin-top: 0;">Let's Connect!</h2>
                <p style="color: rgba(255,255,255,0.9);">I'd love to discuss how I can contribute to your team or project.</p>
                <a href="mailto:venkatateja310@gmail.com" style="display: inline-block; background: white; color: #6366f1; padding: 12px 30px; border-radius: 25px; text-decoration: none; font-weight: bold; margin-top: 10px;">Get in Touch</a>
              </div>
              
              <div style="margin: 20px 0;">
                <h3 style="color: #1f2937;">Quick Links:</h3>
                <p>🔗 <a href="https://linkedin.com/in/vanamala-venkata-teja-21b910262" style="color: #6366f1;">LinkedIn</a></p>
                <p>💻 <a href="https://github.com/YVenkataTeja" style="color: #6366f1;">GitHub</a></p>
              </div>
              
              <p style="color: #6b7280; font-size: 14px; border-top: 1px solid #e5e7eb; padding-top: 20px;">
                Best regards,<br>
                <strong>Venkata Teja Y</strong><br>
                Data Scientist & Full Stack Developer
              </p>
            </div>
          `,
        }),
      });

      console.log("Visitor email sent:", await visitorEmailResponse.json());
    }

    return new Response(
      JSON.stringify({ success: true, message: "Notifications sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in resume-notification function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
