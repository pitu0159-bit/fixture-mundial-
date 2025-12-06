import React, { useRef, useState } from 'react';
import { Upload, Loader2, X } from 'lucide-react';
import { parseFixtureImage } from '../services/geminiService';
import { Group } from '../types';

interface ImageUploaderProps {
  onGroupsParsed: (groups: Group[]) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onGroupsParsed, isOpen, onClose }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64String = (reader.result as string).split(',')[1];
        const groups = await parseFixtureImage(base64String);
        onGroupsParsed(groups);
        onClose();
      } catch (err) {
        setError("Failed to analyze image. Please try again or use a clearer image.");
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h3 className="text-2xl font-bold text-white mb-2">Import Custom Fixture</h3>
        <p className="text-slate-400 mb-6 text-sm">
          Upload an image of a tournament draw (like the one in the example) and our AI will extract the groups for you.
        </p>

        {error && (
          <div className="bg-red-900/30 text-red-300 p-3 rounded-lg mb-4 text-sm border border-red-800">
            {error}
          </div>
        )}

        <div 
          onClick={() => !isLoading && fileInputRef.current?.click()}
          className={`
            border-2 border-dashed border-slate-700 rounded-xl h-48 
            flex flex-col items-center justify-center gap-4 cursor-pointer
            hover:border-cyan-500 hover:bg-slate-800/50 transition-all
            ${isLoading ? 'opacity-50 pointer-events-none' : ''}
          `}
        >
          {isLoading ? (
            <div className="flex flex-col items-center animate-pulse">
              <Loader2 className="animate-spin text-cyan-400 mb-2" size={32} />
              <span className="text-cyan-400 text-sm">Analyzing image with Gemini AI...</span>
            </div>
          ) : (
            <>
              <div className="p-4 bg-slate-800 rounded-full text-cyan-400">
                <Upload size={32} />
              </div>
              <span className="text-slate-300 font-medium">Click to Upload Image</span>
            </>
          )}
        </div>

        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange}
        />
        
        <p className="mt-4 text-xs text-center text-slate-500">
          Powered by Gemini 2.5 Flash
        </p>
      </div>
    </div>
  );
};
