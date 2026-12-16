import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema } from "./contact-schema";
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("../integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      });
    if (error) return { ok: false, message: "Your enquiry could not be saved. Please try again." };
    if (data.trap) {
      await supabaseAdmin
        .from("contact_submissions")
        .update({ notification_status: "suppressed" })
        .eq("id", id);
    } else {
      const notification = await notifyOwner(
        {
          subject: "New website enquiry",
          text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not supplied"}\nSubject: ${data.subject}\n\n${data.message}`,
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
      );
      const { error: statusError } = await supabaseAdmin
        .from("contact_submissions")
        .update({
          notification_status: notification.sent ? "sent" : "failed",
          notification_error: notification.sent ? null : notification.message,
        })
        .eq("id", id);
      if (statusError) console.error("Unable to record enquiry notification status");
    }
    return { ok: true, message: "Your enquiry has been received. Thank you for getting in touch." };
  });
