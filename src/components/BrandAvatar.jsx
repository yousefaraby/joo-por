import { useTheme } from '../context/useTheme';
import avatarDark from '../assets/yousef-avatar-dark-128.webp';
import avatarLight from '../assets/yousef-avatar-light-128.webp';
import './BrandAvatar.css';

export default function BrandAvatar({ className = '' }) {
  const { theme } = useTheme();

  return (
    <span className={`brand-avatar ${className}`} aria-hidden="true">
      <img src={theme === 'dark' ? avatarDark : avatarLight} alt="" width="128" height="128" decoding="async" />
    </span>
  );
}
