import { resend } from '@/lib/resend';
import { InviteEmail } from '@/emails/invite-email';

export const sendProjectInvite = async (
    email: string, 
    projectName: string, 
    invitedBy: string,
    replyTo: string,
    inviteLink: string
) => {
    if (!resend) {
        console.warn('Resend is not configured. Skipping email sending.');
        console.log(`Email to: ${email}, Subject: You're invited to collaborate on ${projectName}`);
        // For demonstration, we'll return a success-like response
        return { message: `Invitation email would be sent to ${email}.` };
    }

    try {
        await resend.emails.send({
            from: 'SkillMapper.AI <onboarding@resend.dev>',
            to: email,
            reply_to: replyTo,
            subject: `${invitedBy} invited you to join ${projectName}`,
            react: InviteEmail({
                projectName,
                invitedBy,
                inviteLink
            }),
        });
        return { message: `Invitation sent to ${email}.` };
    } catch (error) {
        console.error('Resend Error:', error);
        throw new Error('Failed to send invitation email.');
    }
};
