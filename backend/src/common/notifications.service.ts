
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MailerService } from "./mailer.service.js";

type ContactNotification = {
  name: string;
  email: string;
  subject?: string | null;
  message: string;
};

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly mailer: MailerService,
  ) {}

  private escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (char) => {
      const entities: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return entities[char];
    });
  }

  async notifyContactMessage(
    payload: ContactNotification,
  ): Promise<void> {
    const ownerEmail =
      this.config.get<string>("OWNER_NOTIFY_EMAIL")?.trim() ||
      this.config.get<string>("ADMIN_EMAIL")?.trim() ||
      "imranh.dev1@gmail.com";

    const name = this.escapeHtml(payload.name);
    const email = this.escapeHtml(payload.email);
    const subject = this.escapeHtml(
      payload.subject?.trim() || "(No subject)",
    );
    const message = this.escapeHtml(payload.message);

    const subjectLine =
      payload.subject?.trim() || "New portfolio contact message";

    // 1. Owner notification email
    const ownerText = [
      "You received a new portfolio contact message.",
      "",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Subject: ${subjectLine}`,
      "",
      "Message:",
      payload.message,
    ].join("\n");

    const ownerHtml = `
      <div style="font-family:Arial,sans-serif;">
        <h2>New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr style="border:0;border-top:1px solid #ddd;margin:20px 0;" />
        <h3>Message</h3>
        <p style="white-space:pre-wrap;line-height:1.7;">${message}</p>
        <hr style="border:0;border-top:1px solid #ddd;margin:20px 0;" />
        <p style="color:#777;">Portfolio Contact System</p>
      </div>
    `;

    const ownerSent = await this.mailer.send({
      to: ownerEmail,
      subject: `${subjectLine}`,
      text: ownerText,
      html: ownerHtml,
      replyTo: payload.email,
    });

    // 2. Visitor automatic confirmation email
    const visitorText = [
      `Hi ${payload.name},`,
      "",
      "Thank you for contacting me through my portfolio!",
      "",
      "I have successfully received your message and will review it shortly.",
      "I will get back to you as soon as possible.",
      "",
      "Your submitted message:",
      payload.message,
      "",
      "Best regards,",
      "Imran Hossain",
      "Software Developer",
    ].join("\n");

    const visitorHtml = `
      <div style="background:#f4f4f5;padding:32px 16px;font-family:Arial,sans-serif;">
        <div style="max-width:560px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">
          <div style="background:#18181b;padding:28px 24px;text-align:center;">
            <h1 style="color:#ffffff;font-size:23px;margin:0;">
              Imran Hossain
            </h1>
            <p style="color:#d4d4d8;margin:8px 0 0;">
              Software Developer
            </p>
          </div>

          <div style="padding:30px 24px;color:#27272a;">
            <h2 style="font-size:21px;">Thank You for Reaching Out!</h2>

            <p style="line-height:1.7;">Hi ${name},</p>

            <p style="line-height:1.7;">
              Thank you for contacting me through my portfolio.
              I have successfully received your message.
            </p>

            <p style="line-height:1.7;">
              I appreciate your interest and will review your message.
              I'll get back to you as soon as possible.
            </p>

            <div style="background:#f4f4f5;padding:18px;border-radius:8px;margin:24px 0;">
              <h3 style="font-size:15px;margin-top:0;">Your Submitted Message</h3>
              <p style="font-size:14px;color:#52525b;">
                <strong>Subject:</strong> ${subject}
              </p>
              <p style="font-size:14px;line-height:1.7;white-space:pre-wrap;color:#52525b;">
                ${message}
              </p>
            </div>

            <p style="line-height:1.7;">
              Best regards,<br/>
              <strong>Imran Hossain</strong><br/>
              Software Developer
            </p>
          </div>

          <div style="padding:18px;text-align:center;border-top:1px solid #e4e4e7;">
            <p style="font-size:12px;color:#71717a;margin:0;">
              This is an automatic confirmation email from my portfolio website.
            </p>
          </div>
        </div>
      </div>
    `;

    const replySent = await this.mailer.send({
      to: payload.email,
      subject: "Thank You for Contacting Me — Imran Hossain",
      text: visitorText,
      html: visitorHtml,
      replyTo: ownerEmail,
    });

    this.logger.log(
      `Contact email results: owner=${ownerSent}, visitor=${replySent}`,
    );

    if (!ownerSent || !replySent) {
      this.logger.warn(
        "One or more contact emails failed. The original message remains saved in the database.",
      );
    }
  }
}
