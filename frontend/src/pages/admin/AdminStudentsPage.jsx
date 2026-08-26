import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Search,
} from 'lucide-react';
import { LevelBadge } from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/api';

export const AdminStudentsPage = ({ onNavigate }) => {
  const { switchUser } = useAuth();
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await apiClient.getAllUsers();
      setStudents((res.users || []).filter((u) => u.role === 'STUDENT'));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.studentId && s.studentId.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const studentPerformanceMetadata = {
    user_student_1: { avgScore: 68, attempts: 8, topGap: 'Queue (30%)', gapLevel: 'Critical' },
    user_student_2: { avgScore: 74, attempts: 6, topGap: 'Linked Lists (45%)', gapLevel: 'Weak' },
    user_student_3: { avgScore: 54, attempts: 5, topGap: 'Normalization (35%)', gapLevel: 'Critical' },
    user_student_4: { avgScore: 82, attempts: 9, topGap: 'Trees (65%)', gapLevel: 'Moderate' },
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Cohort Student Directory & Gap Registry
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Individual student diagnostic profiles, attempt telemetry, and active gap records
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search students by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Students Directory Table */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-extrabold">
                <th className="pb-3">Student Name</th>
                <th className="pb-3">Student ID</th>
                <th className="pb-3">Department</th>
                <th className="pb-3">Tests Taken</th>
                <th className="pb-3">Average Score</th>
                <th className="pb-3">Detected Learning Gap</th>
                <th className="pb-3 text-right">Diagnostic Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((s) => {
                const meta = studentPerformanceMetadata[s.id] || {
                  avgScore: 70,
                  attempts: 4,
                  topGap: 'Linked Lists (40%)',
                  gapLevel: 'Weak',
                };

                return (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-blue-700 text-xs shadow-2xs">
                          {s.avatar ? (
                            <img
                              src={s.avatar}
                              alt={s.name}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            s.name.charAt(0)
                          )}
                        </div>
                        <div>
                          <div className="font-extrabold text-slate-900">{s.name}</div>
                          <div className="text-[10px] text-slate-500">{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 font-mono text-xs text-slate-600 font-semibold">{s.studentId}</td>
                    <td className="py-3.5 text-slate-600 font-semibold">{s.department}</td>
                    <td className="py-3.5 font-extrabold text-slate-900">{meta.attempts} tests</td>
                    <td className="py-3.5 font-extrabold">
                      <span className={meta.avgScore >= 70 ? 'text-emerald-700' : 'text-amber-700'}>
                        {meta.avgScore}%
                      </span>
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900">{meta.topGap}</span>
                        <LevelBadge level={meta.gapLevel} size="sm" />
                      </div>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        onClick={() => {
                          switchUser(s.id);
                          onNavigate('dashboard');
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                      >
                        Inspect Student View <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
