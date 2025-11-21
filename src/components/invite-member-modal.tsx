
'use client';

import { useEffect, useState } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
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
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Plus, Send, Mail, Loader2, AlertCircle } from 'lucide-react';
import { inviteMember, type InviteFormState } from '@/actions/invite-member';
import { useParams } from 'next/navigation';
import { Alert, AlertDescription } from './ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Send Invitation
        </>
      )}
    </Button>
  );
}

export function InviteMemberModal() {
  const { toast } = useToast();
  const params = useParams();
  const projectId = typeof params.id === 'string' ? params.id : '';
  const [isOpen, setIsOpen] = useState(false);

  const initialState: InviteFormState = { message: '', errors: {} };
  const [state, dispatch] = useActionState(inviteMember, initialState);

  useEffect(() => {
    if (state.message && !state.errors?._form && !state.errors?.email && !state.errors?.role) {
      toast({
        title: 'Invitation Sent!',
        description: state.message,
      });
      setIsOpen(false);
    } 
  }, [state, toast]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-full w-full border-dashed border-2 flex-col gap-2 text-muted-foreground hover:text-foreground hover:bg-muted">
            <Plus className="h-8 w-8" />
            <span className="font-semibold">Invite Member</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Expand the Squad</DialogTitle>
          <DialogDescription>
            Invite a new member to collaborate on this project.
          </DialogDescription>
        </DialogHeader>
        <form action={dispatch}>
          <div className="grid gap-6 py-4">
            {state.errors?._form && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        {state.errors._form.join(', ')}
                    </AlertDescription>
                </Alert>
            )}
            <input type="hidden" name="projectId" value={projectId} />
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                    className="pl-10"
                  />
              </div>
              {state.errors?.email &&
                state.errors.email.map((error: string) => (
                  <p className="text-sm font-medium text-destructive" key={error}>
                    {error}
                  </p>
                ))}
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select name="role" defaultValue="Frontend">
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Frontend">Frontend</SelectItem>
                  <SelectItem value="Backend">Backend</SelectItem>
                  <SelectItem value="Designer">Designer</SelectItem>
                  <SelectItem value="Product Manager">Product Manager</SelectItem>
                </SelectContent>
              </Select>
                 {state.errors?.role &&
                    state.errors.role.map((error: string) => (
                    <p className="text-sm font-medium text-destructive" key={error}>
                        {error}
                    </p>
                    ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
              <div>
                <Label htmlFor="access-level">Editor Access</Label>
                <p className="text-xs text-muted-foreground">
                  Allow this user to make changes to the project.
                </p>
              </div>
              <Switch id="access-level" name="isEditor" defaultChecked />
            </div>
          </div>
          <DialogFooter>
             <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
