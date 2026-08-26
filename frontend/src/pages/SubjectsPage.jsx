import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Code2,
  Database,
  Layers,
  Network,
  Plus,
  Search,
} from 'lucide-react';
import { DifficultyBadge } from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';

export const SubjectsPage = ({ onNavigate }) => {
  const { role } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('subj_ds');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddTopicModal, setShowAddTopicModal] = useState(false);

  // New topic form state
  const [newTopicName, setNewTopicName] = useState('');
  const [newTopicDesc, setNewTopicDesc] = useState('');
  const [newTopicDifficulty, setNewTopicDifficulty] = useState(0.5);
  const [newTopicPrereqs, setNewTopicPrereqs] = useState('');
  const [newTopicConcepts, setNewTopicConcepts] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [subjRes, topRes] = await Promise.all([
        apiClient.getSubjects(),
        apiClient.getTopics(),
      ]);
      setSubjects(subjRes.subjects || []);
      setTopics(topRes.topics || []);
      if (subjRes.subjects?.length && !selectedSubjectId) {
        setSelectedSubjectId(subjRes.subjects[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const currentSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const subjectTopics = topics.filter((t) => t.subjectId === selectedSubjectId);

  const filteredTopics = subjectTopics.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getSubjectIcon = (iconName) => {
    switch (iconName) {
      case 'Database':
        return <Database className="h-5 w-5" />;
      case 'Code2':
        return <Code2 className="h-5 w-5" />;
      case 'Network':
        return <Network className="h-5 w-5" />;
      default:
        return <Layers className="h-5 w-5" />;
    }
  };

  const handleCreateTopic = async (e) => {
    e.preventDefault();
    if (!newTopicName || !selectedSubjectId) return;

    try {
      const res = await apiClient.createTopic({
        subjectId: selectedSubjectId,
        name: newTopicName,
        description: newTopicDesc,
        difficulty: Number(newTopicDifficulty),
        prerequisites: newTopicPrereqs.split(',').map((s) => s.trim()).filter(Boolean),
        keyConcepts: newTopicConcepts.split(',').map((s) => s.trim()).filter(Boolean),
      });

      if (res && res.topic) {
        setTopics((prev) => [...prev, res.topic]);
        setShowAddTopicModal(false);
        setNewTopicName('');
        setNewTopicDesc('');
        setNewTopicPrereqs('');
        setNewTopicConcepts('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Syllabus & Topic Hierarchies
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Topic-level mapping powering fine-grained AI learning gap diagnostics
          </p>
        </div>
        {role === 'ADMIN' && (
          <button
            onClick={() => setShowAddTopicModal(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            <Plus className="h-4 w-4" />
            Add Topic to Syllabus
          </button>
        )}
      </div>

      {/* Subject Tabs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {subjects.map((subj) => {
          const isSelected = subj.id === selectedSubjectId;
          const count = topics.filter((t) => t.subjectId === subj.id).length;
          return (
            <button
              key={subj.id}
              onClick={() => setSelectedSubjectId(subj.id)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/80 shadow-xs'
                  : 'border-slate-200/80 bg-white hover:border-blue-300'
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {getSubjectIcon(subj.iconName)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                    {subj.code}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">{count} Topics</span>
                </div>
                <div className="truncate text-xs font-extrabold text-slate-900">
                  {subj.name}
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] font-medium text-slate-500">
                  {subj.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Subject Banner & Topic List */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-slate-900">
                {currentSubject?.name} Syllabus
              </h2>
              <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                {currentSubject?.code}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Each topic contains specific cognitive learning objectives tracked by the ML model.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search topics or concepts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Topics Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTopics.map((topic, idx) => (
            <div
              key={topic.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-4 transition hover:border-blue-300 hover:bg-blue-50/20"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[10px] font-extrabold text-blue-800">
                      {topic.orderIndex || idx + 1}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {topic.name}
                    </h3>
                  </div>
                  <DifficultyBadge difficulty={topic.difficulty} />
                </div>

                <p className="mt-2 text-xs font-medium text-slate-600">
                  {topic.description}
                </p>

                {/* Key Concepts Tags */}
                {topic.keyConcepts && topic.keyConcepts.length > 0 && (
                  <div className="mt-3">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Key Concepts
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {topic.keyConcepts.map((concept, cIdx) => (
                        <span
                          key={cIdx}
                          className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3">
                <span className="text-[10px] font-bold text-slate-400">
                  {topic.prerequisites?.length ? `Prereqs: ${topic.prerequisites.join(', ')}` : 'No Prerequisites'}
                </span>
                <button
                  onClick={() => onNavigate('admin-questions', { topicId: topic.id })}
                  className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                >
                  View Questions <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Topic Modal */}
      {showAddTopicModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h3 className="text-base font-extrabold text-slate-900">
              Add New Topic to {currentSubject?.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Create a new learning objective for gap tracking.
            </p>

            <form onSubmit={handleCreateTopic} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Topic Name
                </label>
                <input
                  type="text"
                  required
                  value={newTopicName}
                  onChange={(e) => setNewTopicName(e.target.value)}
                  placeholder="e.g. Circular Queue & Buffer Overflow"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newTopicDesc}
                  onChange={(e) => setNewTopicDesc(e.target.value)}
                  placeholder="Describe concept objective..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Difficulty Score ({newTopicDifficulty})
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={newTopicDifficulty}
                    onChange={(e) => setNewTopicDifficulty(e.target.value)}
                    className="mt-2 w-full accent-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Prerequisites (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={newTopicPrereqs}
                    onChange={(e) => setNewTopicPrereqs(e.target.value)}
                    placeholder="Arrays, Pointers"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Key Concepts (comma-separated)
                </label>
                <input
                  type="text"
                  value={newTopicConcepts}
                  onChange={(e) => setNewTopicConcepts(e.target.value)}
                  placeholder="Modulo arithmetic, Front pointer, Rear pointer"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddTopicModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700"
                >
                  Add Topic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
