import {useForm, SubmitHandler} from 'react-hook-form';
import * as React from "react";
import {useTranslation} from "react-i18next";
import {TaskFormData, TaskFormProps, TaskPriorities, TaskStatuses} from "@/components/Tasks/interfaces";
import {createTask, updateTask} from "@/api/tasks";
import {useState} from "react";
import ErrorNotice from "@/components/Notices/ErrorNotice";


const TaskForm: React.FC<TaskFormProps> = (props) => {
  const {t} = useTranslation();

  const {onSuccess, onDismiss, task} = props;
  const [errorMessage, setErrorMessage] = useState<string>();

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors}
  } = useForm<TaskFormData>({
    defaultValues: {
      title: task?.title ?? '',
      description: task?.description ?? '',
      priority: task?.priority ?? 'low',
      status: task?.status ?? 'pending',
      dueDate: task?.dueDate ?? new Date().toISOString().split('T')[0]
    }
  });

  const closeModal = () => {
    onDismiss();
  };

  const onSubmit: SubmitHandler<TaskFormData> = (data) => {

    const request = task ? updateTask(task.id, data) : createTask(data);

    request.then(() => {
      reset();
      onSuccess();
    }).catch((error) => setErrorMessage(error?.response?.data?.message ?? error?.message));
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">

        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">

          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">{t('Add New Task')}</h2>
            <button
              onClick={() => closeModal()}
              className="text-gray-400 hover:text-gray-600 transition-colors text-2xl"
            >
              &times;
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">

            {errorMessage && (<ErrorNotice message={errorMessage} />)}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Title')}</label>
              <input
                {...register("title", {
                  required: t('Title is required'),
                  minLength: {value: 3, message: t('Min 3 characters')}
                })}
                placeholder={t('Enter task title')}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all ${
                  errors.title ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                }`}
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Description')}</label>
              <textarea
                {...register("description")}
                placeholder={t('Details about the task...')}
                rows={3}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all`}
              />
              {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Priority')}</label>
              <select
                {...register("priority")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-200 focus:outline-none"
              >
                {TaskPriorities.map((priority) => (
                  <option key={`priority-${priority}`} value={priority}>{t(priority)}</option>
                ))}
              </select>
            </div>

            {task && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Status')}</label>
                <select
                  {...register("status")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-200 focus:outline-none"
                >
                  {TaskStatuses.map((status) => (
                    <option key={`status-${status}`} value={status}>{t(status)}</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Due Date')}</label>
              <input
                type="date"
                {...register("dueDate")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
            </div>

            <div className="flex space-x-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => closeModal()}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                {t('Cancel')}
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md transition-colors"
              >
                {t('Save Task')}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;
