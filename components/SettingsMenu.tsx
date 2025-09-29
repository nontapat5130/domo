import React from 'react';
import type { ReadingSettings } from '../types';
import { XIcon, FontSizeIcon, LineHeightIcon, FontFamilyIcon, SpeakerOnIcon, SpeakerOffIcon } from './icons/Icons';

interface SettingsMenuProps {
  settings: ReadingSettings;
  onSettingsChange: (settings: ReadingSettings) => void;
  isOpen: boolean;
  onClose: () => void;
  isSpeaking: boolean;
  onToggleSpeech: () => void;
}

const SettingRow: React.FC<{ icon: React.ReactNode; label: string; children: React.ReactNode }> = ({ icon, label, children }) => (
  <div className="flex items-center justify-between p-3 border-b border-gray-800">
    <div className="flex items-center gap-3 text-gray-300">
      {icon}
      <span className="text-sm">{label}</span>
    </div>
    <div className="flex items-center gap-2">
      {children}
    </div>
  </div>
);


export const SettingsMenu: React.FC<SettingsMenuProps> = ({ settings, onSettingsChange, isOpen, onClose, isSpeaking, onToggleSpeech }) => {
  const updateSetting = <K extends keyof ReadingSettings,>(key: K, value: ReadingSettings[K]) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
     <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>
      <aside className={`fixed top-0 right-0 h-full bg-gray-950 border-l border-gray-800 w-72 flex-shrink-0 flex flex-col transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">ตั้งค่า</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <XIcon />
          </button>
        </div>
        
        <div className="p-2">
          {/* Font Size */}
          <SettingRow icon={<FontSizeIcon />} label="ขนาดตัวอักษร">
            <button onClick={() => updateSetting('fontSize', Math.max(12, settings.fontSize - 1))} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600">-</button>
            <span className="w-10 text-center text-sm">{settings.fontSize}px</span>
            <button onClick={() => updateSetting('fontSize', Math.min(32, settings.fontSize + 1))} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600">+</button>
          </SettingRow>

          {/* Line Height */}
          <SettingRow icon={<LineHeightIcon />} label="ระยะห่างบรรทัด">
            <button onClick={() => updateSetting('lineHeight', Math.max(1.2, settings.lineHeight - 0.1))} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600">-</button>
            <span className="w-10 text-center text-sm">{settings.lineHeight.toFixed(1)}</span>
            <button onClick={() => updateSetting('lineHeight', Math.min(2.5, settings.lineHeight + 0.1))} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600">+</button>
          </SettingRow>

          {/* Font Family */}
          <SettingRow icon={<FontFamilyIcon />} label="รูปแบบตัวอักษร">
            <div className="flex rounded-md bg-gray-700 p-0.5">
              <button onClick={() => updateSetting('fontFamily', 'sans')} className={`px-3 py-1 text-sm rounded ${settings.fontFamily === 'sans' ? 'bg-gray-600' : ''}`}>ไม่มีหัว</button>
              <button onClick={() => updateSetting('fontFamily', 'serif')} className={`px-3 py-1 text-sm rounded ${settings.fontFamily === 'serif' ? 'bg-gray-600' : ''}`}>มีหัว</button>
            </div>
          </SettingRow>

           {/* Text-to-Speech */}
          <SettingRow icon={isSpeaking ? <SpeakerOnIcon /> : <SpeakerOffIcon />} label="อ่านออกเสียง">
            <button 
              onClick={onToggleSpeech} 
              className={`px-4 py-1.5 text-sm rounded-md transition-colors ${isSpeaking ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'}`}
            >
              {isSpeaking ? 'หยุด' : 'อ่าน'}
            </button>
          </SettingRow>

        </div>
      </aside>
    </>
  );
};