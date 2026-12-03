export type AnnouncementCategory = 'Academic' | 'Events' | 'Community' | 'Notice';

export interface Announcement {
  id: string;
  title: string;
  category: AnnouncementCategory;
  read: boolean;
}
