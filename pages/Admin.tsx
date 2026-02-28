
import React, { useState, useEffect } from 'react';
import { Project, ProjectCategory, ProjectStatus } from '../types';
import { Plus, Trash2, Edit, Sparkles, Save, Loader2, Users, LayoutDashboard, Database } from 'lucide-react';
import { generateMarketingCopy } from '../services/geminiService';

interface AdminProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}

interface DBUser {
  email: string;
  role: string;
  lastLogin: string;
}

const Admin: React.FC<AdminProps> = ({ projects, setProjects }) => {
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'projects' | 'users'>('projects');
  const [userDb, setUserDb] = useState<DBUser[]>([]);

  useEffect(() => {
    const rawDb = localStorage.getItem('mehta_user_db');
    if (rawDb) {
      setUserDb(JSON.parse(rawDb));
    }
  }, [activeTab]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject({ ...project });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = () => {
    if (!editingProject?.name) return;
    
    if (editingProject.id) {
      setProjects(projects.map(p => p.id === editingProject.id ? (editingProject as Project) : p));
    } else {
      const newProject = {
        ...editingProject,
        id: Math.random().toString(36).substr(2, 9),
        gallery: [],
        highlights: editingProject.highlights || [],
        amenities: editingProject.amenities || []
      } as Project;
      setProjects([newProject, ...projects]);
    }
    setEditingProject(null);
  };

  const handleAIGenerate = async () => {
    if (!editingProject?.name || !editingProject?.location) {
      alert('Please provide project name and location first.');
      return;
    }

    setIsGenerating(true);
    const features = editingProject.highlights || ['Luxury lifestyle', 'Prime location'];
    const copy = await generateMarketingCopy(editingProject.name, features, editingProject.location);
    
    if (copy) {
      setEditingProject({ ...editingProject, description: copy });
    } else {
      alert('Failed to generate copy. Please check API Key or try again.');
    }
    setIsGenerating(false);
  };

  return (
    <div className="pt-32 pb-24 bg-stone-100 dark:bg-stone-950 min-h-screen transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-serif text-stone-900 dark:text-stone-100 transition-colors">Admin Console</h1>
            <p className="text-stone-500 dark:text-stone-400 font-light transition-colors">Manage site data and users from the centralized database.</p>
          </div>
          
          <div className="flex items-center space-x-2 bg-white dark:bg-stone-900 p-1 rounded-sm shadow-sm transition-colors">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`flex items-center space-x-2 px-6 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === 'projects' ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900' : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <LayoutDashboard size={14} />
              <span>Projects</span>
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`flex items-center space-x-2 px-6 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === 'users' ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900' : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <Users size={14} />
              <span>User Database</span>
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <>
            <div className="flex justify-end mb-8">
              <button 
                onClick={() => setEditingProject({ 
                  name: '', 
                  location: '', 
                  category: ProjectCategory.RESIDENTIAL, 
                  status: ProjectStatus.UPCOMING, 
                  pricing: 'TBD',
                  highlights: [],
                  amenities: []
                })}
                className="flex items-center space-x-2 bg-amber-600 text-white px-6 py-3 rounded-sm uppercase text-xs font-bold tracking-widest hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/20"
              >
                <Plus size={16} />
                <span>New Project</span>
              </button>
            </div>

            {editingProject && (
              <div className="bg-white dark:bg-stone-900 p-10 rounded-sm shadow-xl mb-12 animate-in slide-in-from-top duration-500 transition-colors">
                <h2 className="text-2xl font-serif mb-8 dark:text-stone-100">{editingProject.id ? 'Edit' : 'Create'} Project</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 dark:text-stone-500 mb-2">Project Name</label>
                      <input 
                        type="text" 
                        className="w-full border-b border-stone-200 dark:border-stone-700 bg-transparent py-3 outline-none focus:border-amber-600 transition-colors dark:text-stone-100"
                        value={editingProject.name || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 dark:text-stone-500 mb-2">Location</label>
                      <input 
                        type="text" 
                        className="w-full border-b border-stone-200 dark:border-stone-700 bg-transparent py-3 outline-none focus:border-amber-600 transition-colors dark:text-stone-100"
                        value={editingProject.location || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 dark:text-stone-500 mb-2">Category</label>
                        <select 
                          className="w-full border-b border-stone-200 dark:border-stone-700 py-3 outline-none focus:border-amber-600 transition-colors bg-transparent dark:text-stone-100"
                          value={editingProject.category}
                          onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as ProjectCategory })}
                        >
                          {Object.values(ProjectCategory).map(c => <option key={c} value={c} className="dark:bg-stone-800">{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 dark:text-stone-500 mb-2">Status</label>
                        <select 
                          className="w-full border-b border-stone-200 dark:border-stone-700 py-3 outline-none focus:border-amber-600 transition-colors bg-transparent dark:text-stone-100"
                          value={editingProject.status}
                          onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value as ProjectStatus })}
                        >
                          {Object.values(ProjectStatus).map(s => <option key={s} value={s} className="dark:bg-stone-800">{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 dark:text-stone-500 mb-2">Pricing Highlight</label>
                      <input 
                        type="text" 
                        className="w-full border-b border-stone-200 dark:border-stone-700 bg-transparent py-3 outline-none focus:border-amber-600 transition-colors dark:text-stone-100"
                        value={editingProject.pricing || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, pricing: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 dark:text-stone-500">Project Description</label>
                        <button 
                          onClick={handleAIGenerate}
                          disabled={isGenerating}
                          className="flex items-center space-x-1 text-[10px] uppercase tracking-widest font-bold text-amber-600 hover:text-amber-700 disabled:opacity-50"
                        >
                          {isGenerating ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
                          <span>{isGenerating ? 'Drafting...' : 'AI Generate Copy'}</span>
                        </button>
                      </div>
                      <textarea 
                        rows={10}
                        className="w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-4 outline-none focus:border-amber-600 transition-colors rounded-sm text-sm leading-relaxed dark:text-stone-100"
                        value={editingProject.description || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-stone-100 dark:border-stone-800 flex items-center justify-end space-x-4 transition-colors">
                  <button 
                    onClick={() => setEditingProject(null)}
                    className="px-8 py-3 uppercase text-[10px] font-bold tracking-widest text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSave}
                    className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 px-10 py-3 rounded-sm flex items-center space-x-2 uppercase text-[10px] font-bold tracking-widest hover:bg-stone-800 dark:hover:bg-white transition-all shadow-lg"
                  >
                    <Save size={16} />
                    <span>Save Project</span>
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white dark:bg-stone-900 rounded-sm shadow-sm overflow-hidden transition-colors duration-500 border border-transparent dark:border-stone-800">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 transition-colors">
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400">Project</th>
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400">Status</th>
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400">Category</th>
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400">Location</th>
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id} className="border-b border-stone-100 dark:border-stone-800 last:border-0 hover:bg-stone-50/50 dark:hover:bg-stone-800/50 transition-colors">
                      <td className="p-6">
                        <div className="flex items-center space-x-4">
                          <img src={project.mainImage} className="w-12 h-12 object-cover rounded-sm shadow-sm" alt="" />
                          <span className="font-serif text-lg font-bold dark:text-stone-100">{project.name}</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                          project.status === ProjectStatus.COMPLETED ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400' :
                          project.status === ProjectStatus.ONGOING ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' :
                          'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-400'
                        }`}>
                          {project.status}
                        </span>
                      </td>
                      <td className="p-6 text-xs text-stone-500 dark:text-stone-400 uppercase tracking-widest font-bold">{project.category}</td>
                      <td className="p-6 text-sm text-stone-600 dark:text-stone-400 font-light">{project.location}</td>
                      <td className="p-6 text-right">
                        <div className="flex items-center justify-end space-x-4">
                          <button 
                            onClick={() => handleEdit(project)}
                            className="p-2 text-stone-400 dark:text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(project.id)}
                            className="p-2 text-stone-400 dark:text-stone-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="animate-in fade-in duration-500">
            <div className="bg-white dark:bg-stone-900 rounded-sm shadow-sm overflow-hidden border border-transparent dark:border-stone-800">
              <div className="p-6 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Database className="text-amber-600" size={20} />
                  <h3 className="text-lg font-serif dark:text-stone-100">Registered Accounts</h3>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Total: {userDb.length} users</span>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 transition-colors">
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400">User Email</th>
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400">Role</th>
                    <th className="p-6 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 dark:text-stone-400 text-right">Last Login</th>
                  </tr>
                </thead>
                <tbody>
                  {userDb.map((user, idx) => (
                    <tr key={idx} className="border-b border-stone-100 dark:border-stone-800 last:border-0 hover:bg-stone-50/50 dark:hover:bg-stone-800/50 transition-colors">
                      <td className="p-6">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${user.role === 'admin' ? 'bg-amber-100 text-amber-600' : 'bg-stone-100 text-stone-600'}`}>
                            {user.email.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium dark:text-stone-100">{user.email}</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                          user.role === 'admin' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' : 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-6 text-right text-sm text-stone-500 dark:text-stone-400 font-light">
                        {new Date(user.lastLogin).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {userDb.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-20 text-center text-stone-400 italic">No users found in the database.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
