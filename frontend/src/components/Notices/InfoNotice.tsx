import * as React from "react";
import {NoticeProps} from "@/components/Tasks/interfaces";


const InfoNotice: React.FC<NoticeProps> = (props) => {
  const {title, message} = props;
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
      <div className="bg-gray-100 p-3 rounded-full mb-4">
        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      {title && (<h3 className="text-lg font-medium text-gray-900">{title}</h3>)}
      <p className="text-gray-500 text-sm text-center max-w-xs mt-1">
        {message}
      </p>
    </div>
  );
}

export default InfoNotice;
