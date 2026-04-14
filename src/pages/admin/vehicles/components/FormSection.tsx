import { ReactNode } from 'react';

interface FormSectionProps {
  title: string;
  icon: string;
  children: ReactNode;
  description?: string;
}

export default function FormSection({ title, icon, children, description }: FormSectionProps) {
  return (
    <div className="bg-white rounded-2xl p-5 md:p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 flex-shrink-0">
          <i className={`${icon} text-gray-600 text-base`}></i>
        </div>
        <div>
          <h2 className="font-syne font-bold text-gray-900 text-base">{title}</h2>
          {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}
