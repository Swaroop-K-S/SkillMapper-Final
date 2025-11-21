import { acceptInvite, declineInvite } from '@/actions/accept-invite';
import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, Clock, AlertTriangle, ShieldX } from 'lucide-react';
import Link from 'next/link';

// Mock data fetching and validation for demonstration
const getInviteDetails = async (token: string) => {
    // In a real app, you'd query your database:
    // const invite = await prisma.projectInvite.findUnique({ where: { token } });
    
    // Mocking different scenarios based on the token
    if (token === 'valid-token') {
        return {
            id: 'invite123',
            projectId: 'proj-1',
            projectName: 'E-Commerce Platform',
            role: 'Frontend Developer',
            status: 'PENDING',
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // Expires tomorrow
        };
    }
    if (token === 'expired-token') {
         return {
            id: 'invite456',
            projectId: 'proj-2',
            projectName: 'Social Media Dashboard',
            role: 'Backend Developer',
            status: 'PENDING',
            expiresAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // Expired yesterday
        };
    }
     if (token === 'accepted-token') {
         return {
            id: 'invite789',
            projectId: 'proj-3',
            projectName: 'Task Management App',
            role: 'Designer',
            status: 'ACCEPTED',
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5), // Expires in 5 days
        };
    }
    return null;
}

const InviteStatusCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <Card className="w-full max-w-md animate-in fade-in-50">
        <CardHeader className="text-center">
            <div className="mx-auto bg-muted p-3 rounded-full mb-4">
                {icon}
            </div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardFooter>
            <Button asChild variant="outline" className="w-full">
                <Link href="/">Return to Dashboard</Link>
            </Button>
        </CardFooter>
    </Card>
);


export default async function InvitePage({ params }: { params: { token: string } }) {
    const invite = await getInviteDetails(params.token);

    if (!invite) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
                <AppLogo />
                <InviteStatusCard 
                    icon={<AlertTriangle className="h-8 w-8 text-destructive" />}
                    title="Invalid Invitation"
                    description="The invitation link is not valid. Please check the link and try again."
                />
            </main>
        )
    }

    if (new Date() > new Date(invite.expiresAt)) {
         return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
                <AppLogo />
                <InviteStatusCard 
                    icon={<Clock className="h-8 w-8 text-amber-500" />}
                    title="Invitation Expired"
                    description="This invitation has expired. Please ask the project owner to send a new one."
                />
            </main>
        )
    }

     if (invite.status === 'ACCEPTED') {
         return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
                <AppLogo />
                <InviteStatusCard 
                    icon={<ShieldX className="h-8 w-8 text-blue-500" />}
                    title="Invitation Already Accepted"
                    description="This invitation has already been used. You can find the project on your dashboard."
                />
            </main>
        )
    }


    const acceptAction = acceptInvite.bind(null, invite.projectId, invite.id);
    const declineAction = declineInvite.bind(null, invite.projectId, invite.id);

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
            <AppLogo />
            <Card className="w-full max-w-md animate-in fade-in-50">
                <CardHeader className="text-center">
                    <CardTitle>You're Invited!</CardTitle>
                    <CardDescription>
                        You have been invited to join the <strong>{invite.projectName}</strong> project as a <strong>{invite.role}</strong>.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                        <form action={declineAction}>
                            <Button type="submit" variant="outline" className="w-full">
                                <X className="mr-2 h-4 w-4" />
                                Decline
                            </Button>
                        </form>
                         <form action={acceptAction}>
                            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                                <Check className="mr-2 h-4 w-4" />
                                Accept
                            </Button>
                        </form>
                    </div>
                </CardContent>
            </Card>
        </main>
    );
}
