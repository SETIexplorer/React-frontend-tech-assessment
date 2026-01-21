import React, {useState} from 'react'
import './App.css'
import TaskList from "./components/Tasks/TaskList.tsx";
import TaskForm from "@/components/Tasks/TaskForm.tsx";
import {useTranslation} from "react-i18next";
import TaskFilters from "@/components/Tasks/TaskFilters.tsx";

function App() {
  const {t} = useTranslation();

  const [activeTask, setActiveTask] = useState(null);
  const [fetchTimestamp, setFetchTimestamp] = useState(Date.now());
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    priority: 'all',
    status: 'all',
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>React Frontend Developer Assessment</p>
      </header>

      <main className="app-main">
        <div className="w-full mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">

          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold text-gray-800">{t('My Tasks')}</h2>

            <button
              onClick={() => setIsFormVisible(true)}
              className="bg-amber-800 hover:bg-amber-900 text-white font-bold py-1 px-3 rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              {t('Create New')}
            </button>
          </div>

          <TaskFilters onChange={(type, value) => {
            setActiveFilters({
              ...activeFilters,
              [type]: value
            })
          }} />
        </div>

        {isFormVisible && (
          <TaskForm
            task={activeTask}
            onSuccess={() => {
              setFetchTimestamp(Date.now());
              setIsFormVisible(false);
            }}
            onDismiss={() => {
              setActiveTask(null);
              setIsFormVisible(false);
            }} />
        )}

        <TaskList
          editHandler={(task) => {
            setActiveTask(task);
            setIsFormVisible(true);
          }}
          filters={activeFilters}
          fetchTimestamp={fetchTimestamp} />
      </main>
    </div>
  )
}

export default App
