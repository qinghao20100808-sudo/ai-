import React from 'react';
import { TtsParams, VOICE_OPTIONS, RATE_OPTIONS, VOLUME_OPTIONS } from '../types';

interface ControlsProps {
  params: TtsParams;
  onChange: (newParams: TtsParams) => void;
  disabled: boolean;
}

const Controls: React.FC<ControlsProps> = ({ params, onChange, disabled }) => {
  const handleChange = (key: keyof TtsParams, value: string) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Voice Selection */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-slate-700 mb-1">选择人声</label>
        <select
          value={params.voice}
          onChange={(e) => handleChange('voice', e.target.value)}
          disabled={disabled}
          className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 disabled:bg-slate-100 disabled:text-slate-400"
        >
          {VOICE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Rate Selection */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-slate-700 mb-1">语速</label>
        <select
          value={params.rate}
          onChange={(e) => handleChange('rate', e.target.value)}
          disabled={disabled}
          className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 disabled:bg-slate-100 disabled:text-slate-400"
        >
          {RATE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Volume Selection */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-slate-700 mb-1">音量</label>
        <select
          value={params.volume}
          onChange={(e) => handleChange('volume', e.target.value)}
          disabled={disabled}
          className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 disabled:bg-slate-100 disabled:text-slate-400"
        >
          {VOLUME_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Controls;