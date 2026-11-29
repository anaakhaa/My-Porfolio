import React, { useState } from 'react';
import { X, Save, RotateCcw, User, CheckCircle2 } from 'lucide-react';
import { PersonalInfo, DEFAULT_PERSONAL_INFO, saveStoredPersonalInfo } from '../data/portfolioData';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  personalInfo: PersonalInfo;
  onUpdate: (updated: PersonalInfo) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  personalInfo,
  onUpdate,
}) => {
  const [formData, setFormData] = useState<PersonalInfo>(personalInfo);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (field: keyof PersonalInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveStoredPersonalInfo(formData);
    onUpdate(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1500);
  };

  const handleReset = () => {
    setFormData(DEFAULT_PERSONAL_INFO);
    saveStoredPersonalInfo(DEFAULT_PERSONAL_INFO);
    onUpdate(DEFAULT_PERSONAL_INFO);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-[#0f1a36] border border-[#f4f1ea]/25 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden text-[#f4f1ea]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f4f1ea]/20 bg-[#070d1d]/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f4f1ea] text-[#070d1d] flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#f4f1ea]">Edit Profile & Professional Details</h3>
              <p className="text-xs text-slate-300">Customize your title, summary, and contact details instantly</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#16254a] text-slate-300 hover:text-white hover:bg-[#1c2e5c] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedSuccess && (
            <div className="p-4 rounded-xl bg-[#f4f1ea]/15 border border-[#f4f1ea]/30 flex items-center gap-3 text-[#f4f1ea] text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>Changes saved successfully! Your portfolio has been updated.</span>
            </div>
          )}

          <form onSubmit={handleSave} id="edit-profile-form" className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => handleChange('name', e.target.value)}
                className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Professional Title (Hero Subtitle)</label>
              <input
                type="text"
                value={formData.title}
                onChange={e => handleChange('title', e.target.value)}
                placeholder="e.g., Artificial Intelligence Postgraduate & Machine Learning Specialist"
                className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Tagline / Domains</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={e => handleChange('tagline', e.target.value)}
                className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Professional Summary</label>
              <textarea
                rows={4}
                value={formData.summary}
                onChange={e => handleChange('summary', e.target.value)}
                className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea] resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => handleChange('email', e.target.value)}
                  className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={e => handleChange('phone', e.target.value)}
                  className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={e => handleChange('location', e.target.value)}
                  className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Availability</label>
                <input
                  type="text"
                  value={formData.availability}
                  onChange={e => handleChange('availability', e.target.value)}
                  className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={formData.linkedin}
                  onChange={e => handleChange('linkedin', e.target.value)}
                  className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={formData.github}
                  onChange={e => handleChange('github', e.target.value)}
                  className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f4f1ea]"
                />
              </div>
            </div>
          </form>
        </div>

        <div className="px-6 py-4 border-t border-[#f4f1ea]/20 bg-[#070d1d]/90 flex items-center justify-between">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#16254a] text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#16254a] text-slate-300 hover:text-white text-xs font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="edit-profile-form"
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#f4f1ea] hover:bg-slate-200 text-[#070d1d] font-bold text-xs shadow-lg transition-all"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
