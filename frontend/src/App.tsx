import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { DetailsDrawer } from './components/DetailsDrawer';
import { Heatmap } from './components/Heatmap';
import { AdminWorkspace } from './components/AdminWorkspace';
import { LandingPage } from './components/pages/LandingPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CreateModal } from './components/modals/CreateModal';
import { AddResourceModal } from './components/modals/AddResourceModal';
import { AuthModal } from './components/modals/AuthModal';
import { OnboardingWizard } from './components/modals/OnboardingWizard';
import { presetGoals } from './data/presetGoals';
import { TopicNode, CategoryType, Resource } from './types';
import { api } from './api/apiClient';
import { useAuth } from './context/AuthContext';

const STORAGE_KEY = 'learning_tracker_goals_v5';

export default function App() {
  const { isAuthenticated, isAdmin, updatePersona } = useAuth();
  const [activeView, setActiveView] = useState<'landing' | 'dashboard' | 'heatmap' | 'admin'>('landing');

  const [goals, setGoals] = useState<TopicNode[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.error('Failed to load saved goals:', err);
    }
    return presetGoals;
  });

  const [activeGoalId, setActiveGoalId] = useState<string>(goals[0]?.id || 'goal-bcs');
  const [selectedTopic, setSelectedTopic] = useState<TopicNode | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createModalParentId, setCreateModalParentId] = useState<string | undefined>(undefined);
  const [isAddResourceModalOpen, setIsAddResourceModalOpen] = useState(false);
  const [targetResourceTopicId, setTargetResourceTopicId] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  // Auto-switch view if user logs in
  useEffect(() => {
    if (isAuthenticated && activeView === 'landing') {
      setActiveView('dashboard');
    } else if (!isAuthenticated && activeView !== 'landing') {
      setActiveView('landing');
    }
  }, [isAuthenticated]);

  // Security guard: If user is on admin view but not an Admin, redirect to dashboard
  useEffect(() => {
    if (activeView === 'admin' && (!isAuthenticated || !isAdmin)) {
      setActiveView('dashboard');
    }
  }, [activeView, isAuthenticated, isAdmin]);

  // Save goals to LocalStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    } catch (err) {
      console.error('Failed to persist goals:', err);
    }
  }, [goals]);

  // Recalculate progress % recursively
  const recalculateProgress = (node: TopicNode): TopicNode => {
    if (!node.children || node.children.length === 0) {
      if (node.subTasks && node.subTasks.length > 0) {
        const done = node.subTasks.filter((st) => st.completed).length;
        const pct = Math.round((done / node.subTasks.length) * 100);
        return {
          ...node,
          progress: pct,
          completed: pct === 100,
          status: pct === 100 ? 'completed' : pct > 0 ? 'in_progress' : 'not_started',
        };
      }
      return node;
    }

    const updatedChildren = node.children.map((child) => recalculateProgress(child));
    const totalPct = updatedChildren.reduce((sum, child) => {
      if (child.progress !== undefined) return sum + child.progress;
      if (child.completed) return sum + 100;
      return sum;
    }, 0);

    const avgPct = Math.round(totalPct / updatedChildren.length);
    return {
      ...node,
      children: updatedChildren,
      progress: avgPct,
      completed: avgPct === 100,
      status: avgPct === 100 ? 'completed' : avgPct > 0 ? 'in_progress' : 'not_started',
    };
  };

  const updateNodeInTree = (
    tree: TopicNode[],
    targetId: string,
    updater: (n: TopicNode) => TopicNode
  ): TopicNode[] => {
    return tree.map((node) => {
      if (node.id === targetId) {
        return updater(node);
      }
      if (node.children) {
        return {
          ...node,
          children: updateNodeInTree(node.children, targetId, updater),
        };
      }
      return node;
    }).map(recalculateProgress);
  };

  // Handler: Create Goal / Module / Topic / Subtopic
  const handleCreateItem = (data: {
    type: 'goal' | 'module' | 'topic';
    title: string;
    description?: string;
    category?: CategoryType;
    parentId?: string;
  }) => {
    const newId = `${data.type}-${Date.now()}`;

    if (data.type === 'goal') {
      const newGoal: TopicNode = {
        id: newId,
        title: data.title,
        type: 'goal',
        category: data.category || 'BCS',
        progress: 0,
        description: data.description,
        children: [],
      };
      setGoals((prev) => [...prev, newGoal]);
      setActiveGoalId(newId);
      api.createRoadmap(newGoal);
    } else {
      const targetParentId = data.parentId || activeGoalId;
      const isSubtopic = data.type === 'topic' && !targetParentId.startsWith('module') && !targetParentId.startsWith('goal');

      const newItem: TopicNode = {
        id: newId,
        title: data.title,
        type: isSubtopic ? 'subtopic' : data.type,
        status: 'not_started',
        description: data.description,
        resources: [],
        subTasks: [],
        children: [],
      };

      setGoals((prev) =>
        updateNodeInTree(prev, targetParentId, (parent) => ({
          ...parent,
          children: [...(parent.children || []), newItem],
        }))
      );
    }
  };

  const handleOnboardingComplete = async (category: CategoryType, goalTitle: string) => {
    await updatePersona(category);
    handleCreateItem({
      type: 'goal',
      title: goalTitle,
      category,
      description: `Personalized ${category} learning roadmap track`,
    });
    setActiveView('dashboard');
  };

  const handleToggleSubTask = (goalId: string, nodeId: string, subTaskId: string) => {
    setGoals((prev) =>
      updateNodeInTree(prev, nodeId, (node) => ({
        ...node,
        subTasks: (node.subTasks || []).map((st) =>
          st.id === subTaskId ? { ...st, completed: !st.completed } : st
        ),
      }))
    );
  };

  const handleToggleTopicCompleted = (goalId: string, nodeId: string) => {
    setGoals((prev) =>
      updateNodeInTree(prev, nodeId, (node) => {
        const nextCompleted = !node.completed;
        return {
          ...node,
          completed: nextCompleted,
          status: nextCompleted ? 'completed' : 'not_started',
          progress: nextCompleted ? 100 : 0,
          subTasks: (node.subTasks || []).map((st) => ({ ...st, completed: nextCompleted })),
        };
      })
    );
  };

  const handleDeleteNode = (goalId: string, nodeId: string) => {
    const deleteFromTree = (list: TopicNode[]): TopicNode[] => {
      return list
        .filter((n) => n.id !== nodeId)
        .map((n) => ({
          ...n,
          children: n.children ? deleteFromTree(n.children) : [],
        }))
        .map(recalculateProgress);
    };

    setGoals((prev) =>
      prev
        .filter((g) => g.id !== nodeId)
        .map((g) => ({
          ...g,
          children: deleteFromTree(g.children || []),
        }))
    );

    if (selectedTopic?.id === nodeId) {
      setSelectedTopic(null);
      setIsDrawerOpen(false);
    }
  };

  const handleEditNodeTitle = (goalId: string, nodeId: string, newTitle: string) => {
    setGoals((prev) =>
      updateNodeInTree(prev, nodeId, (node) => ({ ...node, title: newTitle }))
    );
  };

  const handleUpdateNotes = (topicId: string, notes: string) => {
    setGoals((prev) =>
      updateNodeInTree(prev, topicId, (node) => ({ ...node, notes }))
    );
    if (selectedTopic?.id === topicId) {
      setSelectedTopic((prev) => (prev ? { ...prev, notes } : null));
    }
    api.updateNotes(topicId, notes);
  };

  const handleAddResource = (resourceData: Omit<Resource, 'id'>) => {
    if (!targetResourceTopicId) return;

    const newRes: Resource = {
      ...resourceData,
      id: `res-${Date.now()}`,
    };

    setGoals((prev) =>
      updateNodeInTree(prev, targetResourceTopicId, (node) => ({
        ...node,
        resources: [...(node.resources || []), newRes],
      }))
    );

    if (selectedTopic?.id === targetResourceTopicId) {
      setSelectedTopic((prev) =>
        prev
          ? {
              ...prev,
              resources: [...(prev.resources || []), newRes],
            }
          : null
      );
    }
  };

  const handleDeleteResource = (topicId: string, resourceId: string) => {
    setGoals((prev) =>
      updateNodeInTree(prev, topicId, (node) => ({
        ...node,
        resources: (node.resources || []).filter((r) => r.id !== resourceId),
      }))
    );

    if (selectedTopic?.id === topicId) {
      setSelectedTopic((prev) =>
        prev
          ? {
              ...prev,
              resources: (prev.resources || []).filter((r) => r.id !== resourceId),
            }
          : null
      );
    }
  };

  const flattenNodes = (list: TopicNode[]): { id: string; title: string; type: string }[] => {
    let result: { id: string; title: string; type: string }[] = [];
    list.forEach((n) => {
      result.push({ id: n.id, title: n.title, type: n.type });
      if (n.children) {
        result = result.concat(flattenNodes(n.children));
      }
    });
    return result;
  };

  // If activeView is 'landing', render Landing Page
  if (activeView === 'landing') {
    return (
      <>
        <LandingPage
          onGetStarted={() => setIsOnboardingOpen(true)}
          onOpenAuth={() => setIsAuthModalOpen(true)}
        />

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={() => setActiveView('dashboard')}
        />

        <OnboardingWizard
          isOpen={isOnboardingOpen}
          onClose={() => setIsOnboardingOpen(false)}
          onComplete={handleOnboardingComplete}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#03141B] text-slate-100 flex flex-row overflow-hidden font-sans">
      {/* Navigation Sidebar */}
      <Sidebar activeView={activeView} onChangeView={setActiveView} />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header 
          title={
            activeView === 'admin' 
              ? 'Admin Workspace' 
              : activeView === 'heatmap' 
              ? 'Contribution Heatmap' 
              : isDrawerOpen 
              ? 'Workspace' 
              : 'Core Tracking'
          } 
          onOpenAuth={() => setIsAuthModalOpen(true)}
        />

        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#03141B] via-[#05212A] to-[#041A22] relative">
          {activeView === 'admin' ? (
            <ProtectedRoute 
              requireAdmin={true}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              onRedirectDashboard={() => setActiveView('dashboard')}
            >
              <AdminWorkspace
                goals={goals}
                onOpenCreateModal={(parentId) => {
                  setCreateModalParentId(parentId);
                  setIsCreateModalOpen(true);
                }}
                onDeleteGoal={(goalId) => handleDeleteNode(goalId, goalId)}
              />
            </ProtectedRoute>
          ) : activeView === 'heatmap' ? (
            <div className="p-6 max-w-5xl mx-auto">
              <Heatmap />
            </div>
          ) : (
            <div className="p-4 sm:p-6 max-w-5xl mx-auto">
              {/* Top Contribution Heatmap Section */}
              <Heatmap />

              {/* Main Dashboard Tree */}
              <Dashboard 
                goals={goals} 
                activeGoalId={activeGoalId}
                onSelectGoal={(id) => setActiveGoalId(id)}
                selectedTopicId={selectedTopic?.id || null} 
                onSelectTopic={(topic) => {
                  setSelectedTopic(topic);
                  setIsDrawerOpen(true);
                }} 
                onOpenCreateModal={(parentId) => {
                  setCreateModalParentId(parentId);
                  setIsCreateModalOpen(true);
                }}
                onOpenAddResourceModal={(topicId) => {
                  setTargetResourceTopicId(topicId);
                  setIsAddResourceModalOpen(true);
                }}
                onToggleSubTask={handleToggleSubTask}
                onToggleTopicCompleted={handleToggleTopicCompleted}
                onDeleteNode={handleDeleteNode}
                onEditNodeTitle={handleEditNodeTitle}
              />
            </div>
          )}
        </main>
      </div>

      {/* Slide-out Details Drawer Panel */}
      <DetailsDrawer 
        topic={selectedTopic} 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)}
        onUpdateNotes={handleUpdateNotes}
        onOpenAddResourceModal={(topicId) => {
          setTargetResourceTopicId(topicId);
          setIsAddResourceModalOpen(true);
        }}
        onDeleteResource={handleDeleteResource}
      />

      {/* Modals */}
      <CreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateItem}
        parentOptions={flattenNodes(goals)}
        initialParentId={createModalParentId}
      />

      <AddResourceModal
        isOpen={isAddResourceModalOpen}
        onClose={() => setIsAddResourceModalOpen(false)}
        onAddResource={handleAddResource}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => setActiveView('dashboard')}
      />

      <OnboardingWizard
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onComplete={handleOnboardingComplete}
      />
    </div>
  );
}
