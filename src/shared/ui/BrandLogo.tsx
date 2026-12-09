import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 28,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/logo_light.png"
        alt="StudySync"
        className="w-full h-full object-contain dark:hidden"
      />
      <img
        src="/logo_dark.png"
        alt="StudySync"
        className="w-full h-full object-contain hidden dark:block"
      />
    </span>
  );
};

