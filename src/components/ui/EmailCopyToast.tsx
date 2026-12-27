interface EmailCopyToastProps {
  visible: boolean;
  message: string;
}

export default function EmailCopyToast({ visible, message }: EmailCopyToastProps) {
  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-lg border border-wald-700 bg-wald-800 px-4 py-2.5 text-sm text-white shadow-lg"
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}