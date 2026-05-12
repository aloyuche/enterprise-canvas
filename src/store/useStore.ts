import { create } from 'zustand';
import { User, Notification, Post, Message } from '../types';

interface AppState {
  user: User | null;
  notifications: Notification[];
  posts: Post[];
  messages: Message[];
  setUser: (user: User | null) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  setMessages: (messages: Message[]) => void;
  sendMessage: (message: Message) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null, // Start with null for login flow
  notifications: [
    {
      id: '1',
      title: 'New Policy Updated',
      message: 'The annual leave policy has been updated for 2024.',
      type: 'INFO',
      read: false,
      createdAt: new Date().toISOString()
    }
  ],
  posts: [
    {
      id: '1',
      title: 'Quarterly Growth Report',
      content: 'We are thrilled to announce a 25% increase in productivity this quarter. This achievement is a testament to the hard work and dedication of every single team member across our global offices.',
      authorId: '1',
      authorName: 'Alex Rivera',
      category: 'Announcements',
      createdAt: new Date().toISOString(),
      imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a22b6497-bf20-4f4c-b1d1-da7babbbcf93/dashboard-hero-77c10c12-1778599621918.webp',
      comments: []
    },
    {
      id: '2',
      title: 'Innovation Lab: Future of Work',
      content: 'Our latest research into hybrid work models suggests that flexibility is the primary driver of employee satisfaction. We are implementing new tools to support this transition.',
      authorId: '2',
      authorName: 'Sarah Chen',
      category: 'Innovation',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/a22b6497-bf20-4f4c-b1d1-da7babbbcf93/blog-post-1-478d3140-1778599722677.webp',
      comments: []
    }
  ],
  messages: [
    {
      id: '1',
      senderId: '2',
      senderName: 'Sarah Chen',
      content: 'Hey Alex, do you have the latest payroll specs?',
      timestamp: new Date().toISOString(),
      isRead: false
    }
  ],
  setUser: (user) => set({ user }),
  addNotification: (notification) => set((state) => ({ 
    notifications: [notification, ...state.notifications] 
  })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  setMessages: (messages) => set({ messages }),
  sendMessage: (message) => set((state) => ({ messages: [...state.messages, message] }))
}));