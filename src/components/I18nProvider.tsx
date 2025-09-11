"use client";

import { useEffect, Suspense } from "react";
import "@/i18n";

interface I18nProviderProps {
  children: React.ReactNode;
}

function I18nProviderContent({ children }: I18nProviderProps) {
  useEffect(() => {
    // i18n initialization happens when this component mounts
    // This ensures client-side only rendering for i18n
  }, []);

  return <>{children}</>;
}

export default function I18nProvider({ children }: I18nProviderProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Loading WorkLenz...</p>
          </div>
        </div>
      }
    >
      <I18nProviderContent>{children}</I18nProviderContent>
    </Suspense>
  );
}
