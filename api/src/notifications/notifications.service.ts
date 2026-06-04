import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as admin from 'firebase-admin';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private firebaseApp: admin.app.App;

  constructor(private prisma: PrismaService) {
    // Initialize Firebase Admin (requires FIREBASE_SERVICE_ACCOUNT_KEY env var)
    try {
      if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
        this.firebaseApp = admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
        });
        this.logger.log('Firebase Admin initialized successfully');
      } else {
        this.logger.warn('FIREBASE_SERVICE_ACCOUNT_KEY is not set. Push notifications will be simulated.');
      }
    } catch (e) {
      this.logger.error('Failed to initialize Firebase Admin', e);
    }
  }

  async sendPushNotification(title: string, body: string, topic: string = 'all') {
    if (this.firebaseApp) {
      try {
        await this.firebaseApp.messaging().send({
          notification: {
            title,
            body,
          },
          topic,
        });
        this.logger.log(`Push notification sent to topic "${topic}"`);
      } catch (error) {
        this.logger.error('Error sending push notification', error);
      }
    } else {
      this.logger.log(`[SIMULATED PUSH] Topic: ${topic} | Title: ${title} | Body: ${body}`);
    }
  }

  async createGlobalNotification(title: string, body: string, type: string) {
    // 1. Send FCM push
    await this.sendPushNotification(title, body, 'all');

    // 2. We can also save it to DB. For global, we'd need a GlobalNotification table,
    // or we save to all users. For MVP, we just send the push. 
    // If we wanted user-specific notifications, we use this.prisma.notification.create()
    return { success: true, message: 'Global notification dispatched' };
  }
  
  async getUserNotifications(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }
  
  async markAsRead(id: string) {
    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }
}
