
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { SlotInfo } from 'react-big-calendar';
import type { MyEvent } from '@/app/schedule/page';
import moment from 'moment';

interface AddEventDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newEvent: Omit<MyEvent, 'start' | 'end'>) => void;
  slotInfo: SlotInfo;
}

export function AddEventDialog({
  isOpen,
  onClose,
  onSave,
  slotInfo,
}: AddEventDialogProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<MyEvent['type']>('todo');

  const handleSave = () => {
    if (title && type) {
      onSave({ title, type });
      setTitle('');
      setType('todo');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Schedule Item</DialogTitle>
          <DialogDescription>
            Fill out the details for your new event.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Code review session"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select value={type} onValueChange={(v) => setType(v as MyEvent['type'])}>
              <SelectTrigger id="type">
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="work_log">Work Log (Green)</SelectItem>
                <SelectItem value="test">Test / Deadline (Red)</SelectItem>
                <SelectItem value="todo">To-Do / Plan (Blue)</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-2 gap-4 text-sm">
             <div className="space-y-1">
                <p className="text-muted-foreground">Start Time</p>
                <p className="font-medium">{moment(slotInfo.start).format('MMM D, h:mm A')}</p>
             </div>
             <div className="space-y-1">
                <p className="text-muted-foreground">End Time</p>
                <p className="font-medium">{moment(slotInfo.end).format('MMM D, h:mm A')}</p>
             </div>
           </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Event</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
