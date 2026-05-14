'use client';

export default function Card({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: '#1e293b',
        padding: '20px',
        borderRadius: '12px',
        color: 'white',
      }}
    >
      {children}
    </div>
  );
}