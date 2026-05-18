import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useSubscription } from '../hooks/useSubscription';
import { FolderPlus, Lock, Folder, MoreVertical, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  createdAt: string;
}

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const { isPro, isLoading } = useSubscription();
  const [projects, setProjects] = useState<Project[]>([]);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handleCreateProject = () => {
    if (!isPro && projects.length >= 1) {
      // Feature Gate: Hobby users can only have 1 project (simulated)
      setShowUpgradeModal(true);
      return;
    }

    // Pro users (or Hobby users with 0 projects) can create a project
    const newProject: Project = {
      id: Math.random().toString(36).substring(7),
      name: `Project ${projects.length + 1}`,
      createdAt: new Date().toLocaleDateString(),
    };
    setProjects([...projects, newProject]);
  };

  return (
    <DashboardLayout title="Projects">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight mb-2">Projects</h2>
          <p className="text-zinc-400">Manage your workspace projects and applications.</p>
        </div>
        <button
          onClick={handleCreateProject}
          disabled={isLoading}
          className="flex items-center gap-2 bg-white text-black px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-white/90 transition-colors disabled:opacity-50"
        >
          {isLoading ? <Loader2 size={16} className="animate-spin" /> : <FolderPlus size={16} />}
          Create New Project
        </button>
      </div>

      {/* Projects List */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/20">
          <div className="bg-zinc-800/50 p-4 rounded-full mb-4">
            <Folder size={32} className="text-zinc-500" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">No projects yet</h3>
          <p className="text-zinc-400 text-sm max-w-sm text-center mb-6">
            Get started by creating your first project. You can manage environments and deployments from within.
          </p>
          <button
            onClick={handleCreateProject}
            className="flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
          >
            Create your first project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-colors group cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-zinc-800 rounded-xl">
                  <Folder size={20} className="text-zinc-300" />
                </div>
                <button className="text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                  <MoreVertical size={18} />
                </button>
              </div>
              <h3 className="text-lg font-medium text-white mb-1">{project.name}</h3>
              <p className="text-xs text-zinc-500">Created on {project.createdAt}</p>
            </div>
          ))}
        </div>
      )}

      {/* Upgrade Required Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="mx-auto bg-indigo-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-indigo-500/20">
              <Lock size={28} className="text-indigo-400" />
            </div>
            
            <h3 className="text-2xl font-semibold text-center text-white mb-2">
              Project Limit Reached
            </h3>
            <p className="text-center text-zinc-400 mb-8 text-sm leading-relaxed">
              You've reached the limit of 1 project on the Hobby plan. Upgrade to a Pro plan to unlock unlimited projects and premium features.
            </p>
            
            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate('/billing')}
                className="w-full bg-white text-black py-3 rounded-xl font-medium text-sm hover:bg-white/90 transition-colors"
              >
                Upgrade to Pro
              </button>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="w-full bg-transparent text-zinc-400 py-3 rounded-xl font-medium text-sm hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Projects;
