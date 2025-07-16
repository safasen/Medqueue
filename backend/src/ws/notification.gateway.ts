// src/gateways/notification.gateway.ts

import {
    WebSocketGateway,
    WebSocketServer,
    OnGatewayConnection,
    OnGatewayDisconnect
  } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from 'src/prisma/prisma.service';
import { Injectable, OnModuleInit } from '@nestjs/common';
import * as jwt from 'jsonwebtoken'
import { parse } from 'cookie';
import Redis from 'ioredis';
  


  @WebSocketGateway({
    cors: {
      origin: '*',
    },
    namespace: '/notifications',
  })
  @Injectable()
  export class NotificationGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;
  
    private clients: Map<string, Socket> = new Map();
    private subscriber = new Redis()
    private decodeJwt(token: string): any {
        try {
          return jwt.verify(token, process.env.JWT_SECRET || 'secret'); 
        } catch (err) {
          console.error('❌ Invalid JWT in cookie');
          return null;
        }
      } 
  
    constructor(private prisma: PrismaService) {}
  
    async handleConnection(socket: Socket) {
      const headers = socket.handshake.headers.cookie
      const cookies = parse(headers || '')
      const token = cookies['auth-token']

      if(!token){
        socket.disconnect()
        return
      }

      const payload = this.decodeJwt(token)
      const doctorId = payload?.sub
  
      this.clients.set(doctorId, socket);
      console.log(`Doctor ${doctorId} connected via WebSocket`);
  
      // Fetch missed notifications
      const notifications = await this.prisma.notification.findMany({
        where: { doctorId, read: false },
        orderBy: { createdAt: 'desc' }
      });
      const caseIds = notifications.map(n => n.caseId);

      const cases = await this.prisma.case.findMany({
        where: { id: { in: caseIds } },
        select: { id: true, title: true },
      });

  
      if (cases.length > 0) {
        socket.emit('missed-notifications', cases);
        console.log(`📦 Delivered ${cases.length} missed notifications`);
        const notificationIds = notifications.map(n => n.id);
        await this.prisma.notification.updateMany({
          where: { id: { in: notificationIds } },
          data: { read: true },
        });

      }
    }

    handleDisconnect(socket: Socket) {
      // Find and remove doctorId associated with this socket
      for (const [doctorId, clientSocket] of this.clients.entries()) {
        if (clientSocket.id === socket.id) {
          this.clients.delete(doctorId);
          console.log(`❌ Doctor ${doctorId} disconnected from WebSocket`);
          break;
        }
      }
    }
  
    async notifyDoctorOrStore(doctorId: string, caseId: string, message: string) {
      const socket = this.clients.get(doctorId);
      if (socket) {
        const cased = await this.prisma.case.findFirst({
          where: { id: caseId },
        });
        socket.emit('case-assigned', {id: caseId, title: cased?.title});
        console.log(`🔔 Notified Doctor ${doctorId} (live)`);
      } else {
        await this.prisma.notification.create({
          data: {
            doctorId,
            caseId,
            message,
          },
        });
        console.warn(`💾 Doctor ${doctorId} offline — notification stored in DB`);
      }
    }

    onModuleInit() {
      console.log('🔌 NotificationGateway initialized');
  
      this.subscriber.subscribe('notify-doctor', (err) => {
        if (err) {
          console.error('❌ Failed to subscribe to notify-doctor:', err);
        } else {
          console.log('📡 Subscribed to Redis channel: notify-doctor');
        }
      });
  
      this.subscriber.on('message', async (_channel, payload) => {
        try {
          const { doctorId, caseId, message } = JSON.parse(payload);
          await this.notifyDoctorOrStore(doctorId, caseId, message);
        } catch (err) {
          console.error('❌ Failed to handle pub/sub message:', err);
        }
      });
    }

  }
  