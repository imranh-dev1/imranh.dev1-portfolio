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

  async notifyContactMessage(payload: ContactNotification): Promise<void> {
    const ownerEmail =
      this.config.get<string>("OWNER_NOTIFY_EMAIL")?.trim() ||
      this.config.get<string>("ADMIN_EMAIL")?.trim() ||
      "imranh.dev1@gmail.com";

    const subjectLine = payload.subject?.trim() || "New portfolio contact message";
    const text = [
      "You received a new portfolio contact message.",
      "",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Subject: ${payload.subject?.trim() || "(none)"}`,
      "",
      "Message:",
      payload.message,
      "",
      "— Portfolio website",
    ].join("\n");

    const ownerSent = await this.mailer.send({
      to: ownerEmail,
      subject: `[Portfolio] ${subjectLine}`,
      text,
      replyTo: payload.email,
    });

    const autoReplyText = [
      `Hi ${payload.name},`,
      "",
      "Thanks for reaching out through my portfolio. I received your message and I’ll get back to you as soon as possible.",
      "",
      "Your message:",
      payload.message,
      "",
      "Best regards,",
      "Imran Hossain",
    ].join("\n");

    const replySent = await this.mailer.send({
      to: payload.email,
      subject: "I received your message — Imran Hossain",
      text: autoReplyText,
      replyTo: ownerEmail,
    });

    if (!ownerSent || !replySent) {
      this.logger.warn(
        `Contact notification status: ownerSent=${ownerSent} autoReplySent=${replySent} (message was still saved in DB).`,
      );
    }
  }
}
