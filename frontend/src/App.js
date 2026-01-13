import React, { useState } from 'react';
import QueueSimulator from './components/QueueSimulator';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <QueueSimulator />
    </div>
  );
}