
import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getWelcome() {
    return {
      success: true,
      statusCode: 200,
      message: "Welcome to Imran Hossain's Portfolio API",
      data: {
        name: "Imran Hossain",
        role: "Full Stack Developer",
        description:
          "Building scalable web applications and modern digital experiences.",
        website: "https://yourdomain.com",
        github: "https://github.com/imranh-dev1",
        linkedin: "https://www.linkedin.com/in/imranh-dev1",
        email: "imranh.dev1@gmail.com",
      },
      meta: {
        version: "1.0.0",
        documentation: "/api/docs",
      },
    };
  }

  getHealth() {
    return {
      success: true,
      message: "Portfolio API is running successfully",
      data: {
        status: "operational",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date().toISOString(),
        uptime: Math.floor(process.uptime()),
      },
    };
  }
}
