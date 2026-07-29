export type StatusType = 'completed' | 'revision' | 'not_started' | 'in_progress';

export type CategoryType = 'BCS' | 'Student' | 'Job' | 'Self-Learner';

export interface Resource {
  id: string;
  type: 'youtube' | 'mdn' | 'stackoverflow' | 'link';
  title: string;
  url: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  color?: string; // ring color
}

export interface TopicNode {
  id: string;
  title: string;
  type: 'goal' | 'module' | 'topic' | 'subtopic';
  category?: CategoryType;
  status?: StatusType;
  progress?: number; // 0-100
  completed?: boolean;
  revisionNeeded?: boolean;
  description?: string;
  notes?: string; // HTML/Rich text or Markdown note content
  codeSnippet?: string;
  resources?: Resource[];
  subTasks?: SubTask[];
  children?: TopicNode[];
  iconType?: 'box' | 'layers' | 'check' | 'circle';
  createdAt?: string;
}
