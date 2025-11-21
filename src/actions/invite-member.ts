
'use server';

import { z } from 'zod';
import { sendProjectInvite } from '@/lib/mail';
import { revalidatePath } from 'next/cache';

const InviteMemberSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  role: z.string().min(1, { message: 'Role is required.' }),
  projectId: z.string(),
});

export type InviteFormState = {
  message?: string;
  errors?: {
    email?: string[];
    role?: string[];
    _form?: string[];
  };
};

export async function inviteMember(
  prevState: InviteFormState,
  formData: FormData
): Promise<InviteFormState> {
  const validatedFields = InviteMemberSchema.safeParse({
    email: formData.get('email'),
    role: formData.get('role'),
    projectId: formData.get('projectId'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the fields.',
    };
  }

  const { email, role, projectId } = validatedFields.data;
  
  // --- SECURITY CHECK ---
  // In a real app, you would get the current user's ID from your auth system.
  // const { session } = auth();
  // const userId = session?.user?.id;
  // const userEmail = session?.user?.email;
  const mockUserId = 'user123'; 
  const mockUserEmail = 'alex@example.com';
  
  // In a real app, you would fetch the project from the database.
  // const project = await prisma.project.findUnique({ where: { id: projectId } });
  const mockProject = { id: projectId, ownerId: 'user123', title: `Project ${projectId}` }; // Mocking project data

  if (mockProject.ownerId !== mockUserId) {
    return { 
        message: 'Unauthorized: Only the project owner can invite new members.',
        errors: {
            _form: ['You do not have permission to perform this action.'],
        }
    };
  }
  // --- END SECURITY CHECK ---


  // In a real database, you'd check if the user is already a member or invited.
  // For this demo, we'll assume the invite is always new.

  try {
    // 1. Generate a unique token
    const token = crypto.randomUUID();

    // 2. Create the invitation link
    const inviteLink = `https://example.com/project/${projectId}/invite/${token}`;

    // In a real app, you'd save the invite to your database here:
    // await prisma.projectInvite.create({
    //   data: {
    //     email,
    //     role,
    //     token,
    //     projectId,
    //     expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
    //   },
    // });
    
    // 3. Send the invitation email
    const emailResult = await sendProjectInvite(
      email,
      mockProject.title,
      'Alex Developer', // Replace with actual inviter name from session
      mockUserEmail, // User's email for the Reply-To field
      inviteLink
    );
    
    // 4. Revalidate the path to update the UI
    revalidatePath(`/projects/${projectId}`);
    
    return { message: emailResult.message };

  } catch (error) {
    console.error('Invitation Error:', error);
    if (error instanceof Error) {
        return { 
            message: 'Failed to send invitation.',
            errors: {
                _form: [error.message],
            }
        };
    }
    return { 
        message: 'Failed to send invitation. Please try again later.',
        errors: {
            _form: ['An unexpected error occurred on the server.'],
        }
    };
  }
}
