import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import nodemailer from "nodemailer";

type MailPayload = {
  to: string;
  subject: string;
  text: string;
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
    return Boolean(host && from);
  }

  private getTransporter(): MailTransporter | null {
    if (this.transporter) return this.transporter;
    if (!this.isEnabled()) return null;

    const host = this.config.get<string>("SMTP_HOST")!.trim();
    const port = Number(this.config.get<string>("SMTP_PORT") || 587);
    const user = this.config.get<string>("SMTP_USER")?.trim();
    const pass = this.config.get<string>("SMTP_PASS")?.trim();

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: user && pass ? { user, pass } : undefined,
    });
    return this.transporter;
  }

  async send(payload: MailPayload): Promise<boolean> {
    const transporter = this.getTransporter();
    const from = this.config.get<string>("MAIL_FROM")?.trim();
    if (!transporter || !from) {
      this.logger.warn("Mail not sent: SMTP is not configured (set SMTP_HOST and MAIL_FROM).");
      return false;
    }

    try {
      await transporter.sendMail({
        from,
        to: payload.to,
        subject: payload.subject,
        text: payload.text,
        replyTo: payload.replyTo,
      });
      return true;
    } catch (error) {
      this.logger.error(`Failed to send mail to ${payload.to}`, error as Error);
      return false;
    }
  }
}
