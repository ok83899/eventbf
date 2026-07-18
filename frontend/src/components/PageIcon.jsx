import { Home, CalendarDays, LogIn, Sparkles } from 'lucide-react';

function PageIcon({ page, size = 18, color = 'currentColor' }) {
  switch (page) {
    case 'home':
      return <Home size={size} color={color} strokeWidth={1.8} />;
    case 'events':
      return <CalendarDays size={size} color={color} strokeWidth={1.8} />;
    case 'login':
      return <LogIn size={size} color={color} strokeWidth={1.8} />;
    default:
      return <Sparkles size={size} color={color} strokeWidth={1.8} />;
  }
}

export default PageIcon;
