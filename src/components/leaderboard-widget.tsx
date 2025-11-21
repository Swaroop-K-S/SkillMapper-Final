
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Trophy } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const leaderboardData = [
    { rank: 1, name: 'Casey Smith', xp: 4520, avatarId: 'user-avatar-3' },
    { rank: 2, name: 'Alex', xp: 4410, avatarId: 'user-avatar-1' },
    { rank: 3, name: 'Jordan Lee', xp: 4350, avatarId: 'user-avatar-2' },
];

export function LeaderboardWidget({ isEditMode }: { isEditMode?: boolean }) {
    const userAvatar1 = PlaceHolderImages.find(p => p.id === 'user-avatar-1');
    const userAvatar2 = PlaceHolderImages.find(p => p.id === 'user-avatar-2');
    const userAvatar3 = PlaceHolderImages.find(p => p.id === 'user-avatar-3');
    
    const getAvatar = (avatarId: string) => {
        switch(avatarId) {
            case 'user-avatar-1': return userAvatar1;
            case 'user-avatar-2': return userAvatar2;
            case 'user-avatar-3': return userAvatar3;
            default: return userAvatar1;
        }
    }

  return (
    <>
      <CardHeader className={cn(isEditMode && 'drag-handle cursor-move')}>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-yellow-400" />
          <span>Top Performers</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        {leaderboardData.map((user) => {
            const avatar = getAvatar(user.avatarId);
            return (
          <div
            key={user.rank}
            className={cn(
              'flex items-center gap-4 p-2 rounded-lg',
              user.rank === 1 && 'bg-yellow-400/10'
            )}
          >
            <div className="font-bold text-lg text-slate-400 w-4">#{user.rank}</div>
            <Avatar className="h-9 w-9">
              <AvatarImage src={avatar?.imageUrl} alt={user.name} data-ai-hint={avatar?.imageHint} />
              <AvatarFallback>{user.name.slice(0,2)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold">{user.name}</p>
            </div>
            <div className="font-mono text-slate-400">{user.xp} XP</div>
          </div>
        )})}
      </CardContent>
      <CardFooter className='p-4'>
        <Link href="/student/leaderboard" className="text-xs text-slate-400 hover:text-white w-full text-center">
            View Global Rankings &rarr;
        </Link>
      </CardFooter>
    </>
  );
}
