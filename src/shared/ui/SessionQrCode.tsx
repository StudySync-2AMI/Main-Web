import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface SessionQrCodeProps {
  value: string;
  size?: number;
  className?: string;
  id?: string;
}

export const SessionQrCode: React.FC<SessionQrCodeProps> = ({
  value,
  size = 128,
  className = '',
  id,
}) => {
  return (
    <div
      id={id}
      style={{ backgroundColor: '#ffffff' }}
      className={`inline-flex items-center justify-center p-2.5 rounded-xl border border-slate-200 shadow-xs ${className}`}
    >
      <QRCodeSVG
        value={value || 'STUDYSYNC'}
        size={size}
        level="M"
        bgColor="#ffffff"
        fgColor="#0f172a"
        includeMargin={false}
      />
    </div>
  );
};
