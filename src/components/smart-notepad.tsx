
'use client';

import { useState } from 'react';
import ReactPlayer from 'react-player';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Clock, Copy, Lightbulb, Trash2 } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface Note {
  content: string;
  timestamp: number;
}

interface SmartNotepadProps {
  playerRef: React.RefObject<ReactPlayer>;
  onTimestampClick: (time: number) => void;
}

export function SmartNotepad({
  playerRef,
  onTimestampClick,
}: SmartNotepadProps) {
  const [activeTab, setActiveTab] = useState('notes');
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    const currentTime = playerRef.current?.getCurrentTime() || 0;
    const newNote: Note = {
      content: noteInput,
      timestamp: Math.round(currentTime),
    };
    setNotes((prev) => [...prev, newNote]);
    setNoteInput('');
  };

  const formatTimestamp = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const mockTranscript = [
    { time: 5, text: 'First, we need to import the necessary hooks...' },
    { time: 15, text: '...then we define our state variables using useState.' },
    { time: 32, text: 'The useEffect hook will handle side effects...' },
    { time: 45, text: '...and finally, we return the JSX for our component.' },
  ];

  return (
    <div className="flex flex-col h-full">
      <Tabs defaultValue="notes" className="flex flex-col flex-1 h-full">
        <TabsList className="grid w-full grid-cols-2 mx-auto mt-4 max-w-[calc(100%-2rem)]">
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="transcript">Transcript</TabsTrigger>
        </TabsList>
        <TabsContent value="notes" className="flex-1 flex flex-col p-4 gap-4 h-full overflow-hidden">
          <div className="relative">
            <Textarea
              placeholder="Take a smart note... it will be timestamped automatically."
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className="pr-20"
            />
            <Button
              size="sm"
              onClick={handleAddNote}
              className="absolute bottom-2 right-2"
            >
              Save Note
            </Button>
          </div>
          <ScrollArea className="flex-1 h-full">
            <div className="space-y-3">
              {notes.map((note, index) => (
                <div key={index} className="bg-slate-800 p-3 rounded-md">
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-slate-300">{note.content}</p>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-400">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <button
                    onClick={() => onTimestampClick(note.timestamp)}
                    className="flex items-center gap-1 text-xs text-indigo-400 mt-2 hover:underline"
                  >
                    <Clock className="h-3 w-3" />
                    <span>{formatTimestamp(note.timestamp)}</span>
                  </button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        <TabsContent value="transcript" className="flex-1 p-4 h-full overflow-hidden">
           <ScrollArea className="h-full">
             <div className="space-y-4">
                {mockTranscript.map(line => (
                     <button
                        key={line.time}
                        className="flex gap-3 text-left w-full p-2 rounded-md hover:bg-slate-800"
                        onClick={() => onTimestampClick(line.time)}
                    >
                        <div className="text-xs font-mono text-indigo-400 pt-1">{formatTimestamp(line.time)}</div>
                        <div className="text-sm text-slate-300">{line.text}</div>
                    </button>
                ))}
             </div>
           </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
