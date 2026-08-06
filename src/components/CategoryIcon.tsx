import {
  Cross, Megaphone, Crown, Heart, Zap, Star,
  BookOpen, BookMarked, Church, Handshake,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Cross,
  Megaphone,
  Crown,
  Hands: Handshake,
  Heart,
  Zap,
  Star,
  BookOpen,
  Church,
  BookMarked,
};

interface Props {
  name: string;
  size?: number;
  className?: string;
}

export default function CategoryIcon({ name, size = 22, className }: Props) {
  const Icon = iconMap[name] ?? BookOpen;
  return <Icon size={size} className={className} />;
}
