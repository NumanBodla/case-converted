import React from 'react';

export interface SectionIllustrationProps {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
}

export const SectionIllustration: React.FC<SectionIllustrationProps> = ({
  src,
  alt,
  caption,
  width,
  height,
  eager = false,
  className = 'section-illustration',
}) => {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? undefined : 'async'}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
};
