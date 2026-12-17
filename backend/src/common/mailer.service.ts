
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import nodemailer from "nodemailer";

type MailPayload = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

@Injectable()
export class MailerService {
  private readonly logger = new Logger(MailerService.name);
  private transporter: MailTransporter | null = null;

  constructor(private readonly config: ConfigService) {}

  isEnabled(): boolean {
    const host = this.config.get<string>("SMTP_HOST")?.trim();
    const from = this.config.get<string>("MAIL_FROM")?.trim();
    const user = this.config.get<string>("SMTP_USER")?.trim();
    const pass = this.config.get<string>("SMTP_PASS")?.trim();

    return Boolean(host && from && user && pass);
  }

  private getTransporter(): MailTransporter | null {
    if (this.transporter) return this.transporter;
    if (!this.isEnabled()) return null;

    const host = this.config.get<string>("SMTP_HOST")!.trim();
    const port = Number(this.config.get<string>("SMTP_PORT") || 587);
    const user = this.config.get<string>("SMTP_USER")!.trim();
    const pass = this.config.get<string>("SMTP_PASS")!
      .replace(/\s/g, "");

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: {
        user,
        pass,
      },
    });

    return this.transporter;
  }

  async send(payload: MailPayload): Promise<boolean> {
    const transporter = this.getTransporter();
    const from = this.config.get<string>("MAIL_FROM")?.trim();

    if (!transporter || !from) {
      this.logger.error(
        "Email not sent: SMTP configuration is incomplete.",
      );
      return false;
    }

    try {
      const info = await transporter.sendMail({
        from,
        to: payload.to,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
        replyTo: payload.replyTo,
      });

      this.logger.log(
        `Email sent successfully. Message ID: ${info.messageId}`,
      );

      return true;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);

      this.logger.error(
        `Failed to send email to ${payload.to}: ${message}`,
      );

      return false;
    }
  }

  async verifyConnection(): Promise<boolean> {
    const transporter = this.getTransporter();

    if (!transporter) {
      this.logger.error("SMTP is not configured.");
      return false;
    }

    try {
      await transporter.verify();
      this.logger.log("SMTP connection verified successfully.");
      return true;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);

      this.logger.error(`SMTP verification failed: ${message}`);
      return false;
    }
  }
}
