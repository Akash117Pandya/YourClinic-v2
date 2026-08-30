import { useState } from 'react';
import ananyaSvg from '../../assets/doctors/ananya-sharma.svg';
import rohanSvg from '../../assets/doctors/rohan-mehta.svg';
import priyaSvg from '../../assets/doctors/priya-nair.svg';
import arjunSvg from '../../assets/doctors/arjun-patel.svg';
import nehaSvg from '../../assets/doctors/neha-iyer.svg';
import kavitaSvg from '../../assets/doctors/kavita-singh.svg';

export const doctorImageMap: Record<string, string> = {
  'AS': ananyaSvg,
  'RM': rohanSvg,
  'PN': priyaSvg,
  'AP': arjunSvg,
  'NI': nehaSvg,
  'KS': kavitaSvg,
};

interface DoctorImageProps {
  src?: string;
  initials?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const sizeMap = {
  xs: 'w-7 h-7 text-[0.6rem]',
  sm: 'w-9 h-9 text-[0.65rem]',
  md: 'w-11 h-11 text-xs',
  lg: 'w-14 h-14 text-sm',
  xl: 'w-20 h-20 text-lg',
  '2xl': 'w-28 h-28 text-xl',
};

export function DoctorImage({ src, initials, name, size = 'md', className = '' }: DoctorImageProps) {
  const [imgError, setImgError] = useState(false);
  
  // Try to find image from various sources
  const imageSrc = src || (initials && doctorImageMap[initials]) || '';
  
  const showImage = imageSrc && !imgError;
  const displayInitials = initials || (name ? name.split(' ').filter(n => n.length > 0).map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'DR');
  
  return (
    <div className={`relative rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0 ${sizeMap[size]} ${className}`}>
      {showImage ? (
        <img
          src={imageSrc}
          alt={name ? `${name}, Doctor` : 'Doctor'}
          className="w-full h-full rounded-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span>{displayInitials}</span>
      )}
    </div>
  );
}
