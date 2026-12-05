import Image, { type ImageProps } from 'next/image';
export type TeamMemberId = 'aurelie' | 'cassandre' | 'clement' | 'elsa' | 'yannice';

type TeamPortraitProps = Omit<ImageProps, 'src' | 'width' | 'height' | 'fill' | 'alt'> & {
  person: TeamMemberId;
  size: number;
  alt?: string;
};

/** Shared, cache-versioned portraits from the team's approved source images. */
export function TeamPortrait({ person, size, alt = '', sizes, style, ...props }: TeamPortraitProps) {
  return <Image
    {...props}
    src={`/images/team/${person}.png`}
    alt={alt}
    width={size}
    height={size}
    sizes={sizes ?? `${size}px`}
    style={{ objectFit: 'contain', borderRadius: '50%', backgroundColor: '#fff', ...style }}
  />;
}
