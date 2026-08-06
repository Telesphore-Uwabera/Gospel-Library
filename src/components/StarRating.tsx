import { Star } from 'lucide-react';
import { renderStars } from '../utils/format';

interface Props {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 12, md: 16, lg: 20 };

export default function StarRating({ rating, reviewCount, size = 'md' }: Props) {
  const { full, half, empty } = renderStars(rating);
  const px = sizes[size];

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={`f${i}`} size={px} className="text-gold-500 fill-gold-500" />
        ))}
        {half && (
          <span style={{ position: 'relative', display: 'inline-block', width: px, height: px }}>
            <Star size={px} className="text-gray-300 fill-gray-300" />
            <span
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '50%',
                overflow: 'hidden',
                display: 'inline-block',
              }}
            >
              <Star size={px} className="text-gold-500 fill-gold-500" />
            </span>
          </span>
        )}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e${i}`} size={px} className="text-gray-300 fill-gray-300" />
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className={`text-gray-500 ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
