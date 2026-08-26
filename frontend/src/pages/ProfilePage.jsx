import React from 'react';
import {
  GraduationCap,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 text-slate-800">
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-blue-600 text-2xl font-black text-white shadow-md shadow-blue-500/20">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              user?.name ? user.name.charAt(0) : 'U'
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                {user?.name}
              </h1>
              <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800 border border-blue-200">
                {user?.role}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-blue-600" /> {user?.email}
              </span>
              <span className="flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5 text-blue-600" /> {user?.department || 'Computer Science & Engineering'}
              </span>
              {user?.studentId && (
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-600" /> ID: {user.studentId}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-sm font-extrabold text-slate-900">Academic Details</h3>
          <div className="mt-4 space-y-3 text-xs font-semibold text-slate-700">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Department</span>
              <span className="font-extrabold text-slate-900">{user?.department || 'Computer Science & Engineering'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Cohort Semester</span>
              <span className="font-extrabold text-slate-900">Semester {user?.semester || 5}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">System Enrollment</span>
              <span className="font-extrabold text-slate-900">Fall 2024 / Active</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">ML Diagnostics Status</span>
              <span className="font-extrabold text-emerald-600">Active Monitoring</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-sm font-extrabold text-slate-900">Active Diagnostic Enrolments</h3>
          <div className="mt-4 space-y-2">
            {[
              { code: 'CS201', name: 'Data Structures & Algorithms', status: 'In Remediation' },
              { code: 'CS301', name: 'Database Management Systems', status: 'Moderate' },
              { code: 'CS102', name: 'Python Programming', status: 'Strong' },
              { code: 'CS304', name: 'Computer Networks', status: 'Strong' },
            ].map((course) => (
              <div
                key={course.code}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
              >
                <div>
                  <span className="font-extrabold text-slate-900">{course.name}</span>
                  <span className="ml-2 font-mono text-[10px] font-bold text-slate-400">{course.code}</span>
                </div>
                <span className="font-extrabold text-blue-600">{course.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
