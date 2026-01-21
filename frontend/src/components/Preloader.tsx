import * as React from "react";
import {useTranslation} from "react-i18next";

const Preloader: React.FC<{ text?: string }> = (props) => {
  const {t} = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex space-x-2 mb-4">
        <div className="w-4 h-4 bg-gray-600 rounded-full animate-bounce"></div>
        <div className="w-4 h-4 bg-gray-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-4 h-4 bg-gray-600 rounded-full animate-bounce [animation-delay:-0.5s]"></div>
      </div>
      <p className="text-lg font-medium tracking-widest animate-pulse">
        { props.text ?? t('Loading...')}
      </p>
    </div>
  );
}

export default Preloader;
