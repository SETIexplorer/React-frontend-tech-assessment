export const TaskStatuses: string[] = ['pending', 'completed', 'in-progress'];
export const TaskPriorities: string[] = ['low', 'medium', 'high'];

export interface TaskModelProps {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'completed' | 'in-progress';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
  updatedAt: string
}

export interface TaskListProps {
  fetchTimestamp: number;
  editHandler: (task: TaskModelProps) => void;
  filters: {
    priority: TaskModelProps['priority'] | 'all',
    status: TaskModelProps['status'] | 'all'
  }
}

export interface TaskFiltersProps {
  onChange: (type: 'status' | 'priority', value: string) => void;
}

export interface TaskFormProps {
  task?: TaskModelProps | null | undefined;
  onSuccess: () => void;
  onDismiss: () => void;
}

export interface TaskFormData {
  title: TaskModelProps['title'];
  description?: TaskModelProps['description'];
  status?: TaskModelProps['status'];
  priority?: TaskModelProps['priority'];
  dueDate?: TaskModelProps['dueDate'];
}

export interface TaskListResponse {
  tasks: TaskModelProps[];
  total: number;
}

export interface NoticeProps {
  title?: string;
  message: string;
}
