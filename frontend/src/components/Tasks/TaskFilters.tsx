import * as React from "react";
import {TaskFiltersProps, TaskPriorities, TaskStatuses} from "@/components/Tasks/interfaces";
import {useTranslation} from "react-i18next";

const TaskFilters: React.FC<TaskFiltersProps> = (props) => {
  const {t} = useTranslation();
  const {onChange} = props;

  const handleChange = (type: 'status' | 'priority', value: string) => {
    onChange(type, value);
  };

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="relative">
          <select
            onChange={(e) => handleChange('status', e.target.value)}
            className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm shadow-sm">
            <option value="" disabled>{t('Status')}</option>
            <option value="all">{t('All')}</option>
            {TaskStatuses.map((status) => (
              <option key={`status-${status}`} value={status}>{t(status)}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>

        <div className="relative">
          <select
            onChange={(e) => handleChange('priority', e.target.value)}
            className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm shadow-sm">
            <option value="" disabled>{t('Priority')}</option>
            <option value="all">{t('All')}</option>
            {TaskPriorities.map((priority) => (
              <option key={`priority-${priority}`} value={priority}>{t(priority)}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>
    </>
  )
}

export default TaskFilters;
