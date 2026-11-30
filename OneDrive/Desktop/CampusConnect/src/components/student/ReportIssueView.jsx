import React, { useState } from 'react';
import { 
  PlusCircle, CheckCircle2, AlertCircle, Upload, 
  ArrowRight, X 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const ReportIssueView = ({ isModal = false, onClose = () => {} }) => {
  const { categories, buildings, createIssue, setActiveTab, setSelectedIssue } = useCampus();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    building: '',
    room: '',
    priority: 'Medium'
  });

  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);
  const [submittedIssue, setSubmittedIssue] = useState(null);

  // Validate form
  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) {
      errs.title = 'Please enter a clear title for the issue.';
    } else if (formData.title.trim().length < 5) {
      errs.title = 'Title must be at least 5 characters.';
    }

    if (!formData.description.trim()) {
      errs.description = 'Please describe the problem details.';
    } else if (formData.description.trim().length < 10) {
      errs.description = 'Description must be at least 10 characters.';
    }

    if (!formData.category) {
      errs.category = 'Please choose an issue category.';
    }

    if (!formData.building) {
      errs.building = 'Please select the affected building or campus zone.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Image upload simulation
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newIssue = createIssue({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      building: formData.building,
      room: formData.room,
      priority: formData.priority,
      imageUrl: imagePreview
    });

    setSubmittedIssue(newIssue);
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      building: '',
      room: '',
      priority: 'Medium'
    });
    setImagePreview(null);
    setErrors({});
    setSubmittedIssue(null);
  };

  // If submitted successfully, show Confirmation Receipt Screen
  if (submittedIssue) {
    return (
      <div className={`bg-slate-900 rounded-2xl border border-indigo-950/80 p-6 sm:p-8 shadow-2xl text-slate-100 ${isModal ? 'max-w-lg mx-auto' : 'max-w-2xl mx-auto my-4'}`}>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-9 h-9 text-cyan-400" />
          </div>

          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-2">
              Issue Successfully Logged
            </span>
            <h2 className="text-2xl font-bold text-white">Complaint Ticket Registered</h2>
            <p className="text-slate-400 text-sm mt-1">
              Your ticket has been recorded in the central database and queued for administrator triage.
            </p>
          </div>

          {/* Ticket preview card */}
          <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800 text-left space-y-3 font-sans">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs text-slate-400">Ticket Identifier</span>
              <span className="font-mono text-sm font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/30">
                {submittedIssue.id}
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block mb-0.5">Title</span>
              <p className="text-sm font-bold text-white">{submittedIssue.title}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400 block">Category</span>
                <span className="font-semibold text-slate-200">{submittedIssue.category}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Location</span>
                <span className="font-semibold text-slate-200">{submittedIssue.building} ({submittedIssue.room || 'General'})</span>
              </div>
              <div>
                <span className="text-slate-400 block">Initial Status</span>
                <span className="font-semibold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded inline-block">
                  Submitted
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Priority</span>
                <span className="font-semibold text-slate-200">{submittedIssue.priority}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => {
                if (isModal) onClose();
                setSelectedIssue(submittedIssue);
                setActiveTab('issues');
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-purple-900/30"
            >
              <span>Track in My Issues</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="py-2.5 px-4 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold text-sm transition-all"
            >
              Report Another Problem
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-slate-900 rounded-2xl border border-indigo-950/80 overflow-hidden shadow-2xl text-slate-100 ${isModal ? 'max-w-2xl w-full' : 'max-w-3xl mx-auto'}`}>
      
      {/* Header */}
      <div className="p-6 bg-slate-950/60 border-b border-indigo-950/80 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-cyan-300 bg-cyan-500/20 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
              Smart Maintenance Desk
            </span>
          </div>
          <h2 className="text-xl font-bold text-white">Report Campus Infrastructure Problem</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Submit a campus complaint. Tickets are automatically tracked with unique identifiers and routed to relevant maintenance teams.
          </p>
        </div>
        {isModal && (
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Issue Title <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Wi-Fi router disconnection in Lab 304, or Broken water tap"
            value={formData.title}
            onChange={(e) => {
              setFormData({ ...formData, title: e.target.value });
              if (errors.title) setErrors({ ...errors, title: null });
            }}
            className={`w-full px-3.5 py-2.5 bg-slate-950/80 border rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all ${
              errors.title ? 'border-rose-500/80 ring-1 ring-rose-500/30' : 'border-slate-800'
            }`}
          />
          {errors.title && (
            <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.title}
            </p>
          )}
        </div>

        {/* Category & Priority Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Category <span className="text-rose-400">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
                if (errors.category) setErrors({ ...errors, category: null });
              }}
              className={`w-full px-3.5 py-2.5 bg-slate-950/80 border rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all ${
                errors.category ? 'border-rose-500/80 ring-1 ring-rose-500/30' : 'border-slate-800'
              }`}
            >
              <option value="" className="bg-slate-900 text-slate-400">Select Category...</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name} className="bg-slate-900 text-white">{c.name}</option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.category}
              </p>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Urgency / Priority
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Low', 'Medium', 'High'].map((p) => {
                const isSelected = formData.priority === p;
                let activeStyle = 'bg-slate-950/70 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white';
                if (isSelected && p === 'Low') activeStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 ring-1 ring-emerald-500/40 font-bold';
                if (isSelected && p === 'Medium') activeStyle = 'bg-amber-500/20 text-amber-300 border-amber-500/40 ring-1 ring-amber-500/40 font-bold';
                if (isSelected && p === 'High') activeStyle = 'bg-rose-500/20 text-rose-300 border-rose-500/40 ring-1 ring-rose-500/40 font-bold';

                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setFormData({ ...formData, priority: p })}
                    className={`py-2 px-3 text-xs rounded-xl border text-center transition-all ${activeStyle}`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Building & Room Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Building */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Campus Building / Location <span className="text-rose-400">*</span>
            </label>
            <select
              value={formData.building}
              onChange={(e) => {
                setFormData({ ...formData, building: e.target.value });
                if (errors.building) setErrors({ ...errors, building: null });
              }}
              className={`w-full px-3.5 py-2.5 bg-slate-950/80 border rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all ${
                errors.building ? 'border-rose-500/80 ring-1 ring-rose-500/30' : 'border-slate-800'
              }`}
            >
              <option value="" className="bg-slate-900 text-slate-400">Select Building...</option>
              {buildings.map((b) => (
                <option key={b.id} value={b.name} className="bg-slate-900 text-white">{b.name}</option>
              ))}
            </select>
            {errors.building && (
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.building}
              </p>
            )}
          </div>

          {/* Room Number */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Room / Zone / Landmark <span className="text-slate-500 font-normal lowercase">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Lab 304, Lecture Hall 2, 2nd Floor Corridor"
              value={formData.room}
              onChange={(e) => setFormData({ ...formData, room: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            />
          </div>

        </div>

        {/* Detailed Description */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Detailed Problem Description <span className="text-rose-400">*</span>
          </label>
          <textarea
            rows={4}
            placeholder="Explain what is broken, how long the issue has persisted, and any safety hazards or impact on classes..."
            value={formData.description}
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              if (errors.description) setErrors({ ...errors, description: null });
            }}
            className={`w-full px-3.5 py-2.5 bg-slate-950/80 border rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all ${
              errors.description ? 'border-rose-500/80 ring-1 ring-rose-500/30' : 'border-slate-800'
            }`}
          />
          {errors.description && (
            <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
            </p>
          )}
        </div>

        {/* Optional Image Attachment */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Attach Photo Proof <span className="text-slate-500 font-normal lowercase">(optional preview)</span>
          </label>
          
          <div className="flex items-center gap-4">
            <label className="cursor-pointer flex items-center gap-2 px-4 py-2.5 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold rounded-xl transition-all">
              <Upload className="w-4 h-4 text-purple-400" />
              <span>{imagePreview ? 'Change Photo' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {imagePreview && (
              <div className="flex items-center gap-2">
                <img
                  src={imagePreview}
                  alt="Attachment preview"
                  className="w-10 h-10 object-cover rounded-lg border border-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setImagePreview(null)}
                  className="text-xs text-rose-400 hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 border-t border-indigo-950/80 flex items-center justify-end gap-3">
          {isModal && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-800 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4 text-cyan-200" />
            <span>Submit Ticket</span>
          </button>
        </div>

      </form>
    </div>
  );
};
