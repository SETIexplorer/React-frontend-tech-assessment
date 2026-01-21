import * as React from "react";
import {useEffect, useState} from "react";
import {useTranslation} from 'react-i18next';
import {fetchTasks} from "@/api/tasks";
import Preloader from "@/components/Preloader";
import {TaskListProps, TaskListResponse, TaskModelProps} from "@/components/Tasks/interfaces";
import InfoNotice from "@/components/Notices/InfoNotice";
import ErrorNotice from "@/components/Notices/ErrorNotice";

const TaskList: React.FC<TaskListProps> = (props) => {
  const {t} = useTranslation();
  const {fetchTimestamp, filters, editHandler} = props;

  const [tasks, setTasks] = useState<TaskModelProps[]>();
  const [errorMessage, setErrorMessage] = useState<string>();
  const [visibleTasks, setVisibleTasks] = useState<TaskModelProps[]>();

  const getStatusColor = (status: TaskModelProps['status']): string => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  const getPriorityBackgroundColor = (priority: TaskModelProps['priority']) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 border-green-200';
      case 'medium':
        return 'bg-blue-100 border-blue-200';
      case 'high':
        return 'bg-red-100 border-red-200';
      default:
        return 'bg-white border-gray-200';
    }
  }

  useEffect(() => {
    fetchTasks()
      .then((response: TaskListResponse) => setTasks(response.tasks))
      .catch((error) => setErrorMessage(error?.response?.data?.message ?? error?.message));
  }, [fetchTimestamp]);

  useEffect(() => {

    if (!tasks) {
      return;
    }

    setVisibleTasks(tasks.filter((task) => {
      return (
        (filters.status === 'all' || task.status === filters.status) &&
        (filters.priority === 'all' || task.priority === filters.priority)
      );
    }));

  }, [tasks, filters]);

  return (
    <div className="w-full mx-auto">
      <div className="space-y-2 space-x-0">
        {errorMessage && (
          <ErrorNotice message={errorMessage} />
        )}

        {!errorMessage && (
          <>
            {!tasks && (
              <Preloader text={t('Loading tasks...')} />
            )}

            {(tasks && !visibleTasks?.length) && (
              <InfoNotice title={t('No tasks found')}
                          message={t("We couldn't find any tasks matching your current filters. Try adjusting your search.")} />
            )}

            {visibleTasks && visibleTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => editHandler(task)}
                className={`${getPriorityBackgroundColor(task.priority)} border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-5`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {task.title}
                  </h3>

                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
                </div>

                <p className="text-gray-600 mt-2 mb-4">
                  {task.description}
                </p>

                <div className="flex items-center text-sm text-gray-500 border-t border-gray-100 pt-3">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{t('Due Date')}: <span className="font-medium text-gray-700">{task.dueDate}</span></span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default TaskList;
