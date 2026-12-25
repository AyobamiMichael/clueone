
const RESEND_API_URL = "https://api.resend.com/emails";
const RECIPIENT = "cluerisksolution@gmail.com";

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(body),
  };
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return response(405, { error: "Method not allowed." });
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) {
    console.error("Missing email service environment variables.");
    return response(500, {
      error: "The email service is not configured yet. Please try again later.",
    });
  }

  let data;

  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return response(400, { error: "Invalid form submission." });
  }

  // Silently accept bot submissions caught by the honeypot.
  if (data.website) {
    return response(200, { message: "Message received." });
  }

  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const phone = String(data.phone || "").trim();
  const service = String(data.service || "").trim();
  const message = String(data.message || "").trim();

  if (!name || !email || !message) {
    return response(400, {
      error: "Please provide your name, email address and message.",
    });
  }

  if (name.length > 100 || email.length > 254 ||
      phone.length > 30 || service.length > 100 ||
      message.length > 5000) {
    return response(400, {
      error: "One or more fields exceed the allowed length.",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return response(400, {
      error: "Please enter a valid email address.",
    });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeService = escapeHtml(service || "Not specified");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  const emailPayload = {
    from: process.env.CONTACT_FROM_EMAIL,
    to: [RECIPIENT],
    reply_to: email,
    subject: `New Clueone website enquiry: ${name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#243447;">
        <div style="background:#123B63;padding:24px;border-radius:12px 12px 0 0;">
          <h2 style="margin:0;color:#ffffff;">New website enquiry</h2>
          <p style="margin:8px 0 0;color:#dce8f3;">Clueone Financial Solutions</p>
        </div>
        <div style="padding:24px;border:1px solid #e5eaf0;border-top:0;border-radius:0 0 12px 12px;">
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Service:</strong> ${safeService}</p>
          <hr style="border:0;border-top:1px solid #e5eaf0;margin:20px 0;" />
          <h3 style="color:#123B63;">Message</h3>
          <p style="line-height:1.7;">${safeMessage}</p>
        </div>
      </div>
    `,
    text: [
      "New Clueone website enquiry",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Service: ${service || "Not specified"}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  };

  try {
    const resendResponse = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    const result = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend API error:", result);
      return response(502, {
        error: "We could not send your message right now. Please try again later.",
      });
    }

    return response(200, {
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Email delivery error:", error);
    return response(500, {
      error: "An unexpected error occurred while sending your message.",
    });
  }
};
