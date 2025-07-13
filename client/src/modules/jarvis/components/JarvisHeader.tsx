import React from 'react';
import { Brain, Zap, MessageSquare, Settings } from 'lucide-react';

export default function JarvisHeader() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <Brain className="h-8 w-8" />
          <div>
            <h1 className="text-lg font-semibold">Jarvis AI Business Suite</h1>
            <p className="text-sm text-blue-100">AI-powered business automation</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-blue-100 hover:text-white hover:bg-blue-700 rounded-lg">
            <Zap className="h-5 w-5" />
          </button>
          <button className="p-2 text-blue-100 hover:text-white hover:bg-blue-700 rounded-lg">
            <MessageSquare className="h-5 w-5" />
          </button>
          <button className="p-2 text-blue-100 hover:text-white hover:bg-blue-700 rounded-lg">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}