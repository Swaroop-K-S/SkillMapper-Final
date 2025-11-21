

'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import {
  Github,
  Linkedin,
  MapPin,
  Globe,
  Edit,
  Save,
  Award,
  Zap,
  Flame,
  Star,
  Code,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import Image from 'next/image';
import { UserNav } from '@/components/user-nav';

const mockUserData = {
  name: 'Alex Developer',
  headline: 'Full Stack Student | Next.js Enthusiast',
  location: 'San Francisco, CA',
  avatarUrl: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjM0NzE1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  avatarFallback: 'AD',
  social: {
    github: 'https://github.com/alexdev',
    linkedin: 'https://linkedin.com/in/alexdev',
    portfolio: 'https://alexdev.com',
  },
  stats: {
    xp: '1,250',
    projects: 3,
    streak: 12,
    skillsMastered: 5,
  },
  bio: "I'm a passionate full-stack developer in training, with a strong focus on building modern, responsive web applications using Next.js and Tailwind CSS. I enjoy tackling complex problems and turning ideas into beautiful, functional products. Currently seeking opportunities to contribute to a dynamic team and continue growing my skills.",
  skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Python'],
};

const featuredProjects = [
  {
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce site with user auth and payments.',
    imageUrl: 'https://images.unsplash.com/photo-1674027392887-751d6396b710?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzdG9yZXxlbnwwfHx8fDE3NjM0NTU0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: "online store",
    tech: ['Next.js', 'Stripe', 'Prisma', 'Tailwind'],
    codeUrl: '#',
    liveUrl: '#',
  },
  {
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for visualizing social media data.',
    imageUrl: 'https://images.unsplash.com/photo-1553379027-34913cb52c1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxzb2NpYWwlMjBkYXNoYm9hcmR8ZW58MHx8fHwxNzYzNTA4OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: "social dashboard",
    tech: ['React', 'D3.js', 'Supabase', 'Shadcn/UI'],
    codeUrl: '#',
    liveUrl: '#',
  },
];

const educationData = [
  {
    dateRange: '2023 - Present',
    title: 'Full-Stack Engineer Career Path',
    institution: 'SkillMapper.AI',
    description: 'Intensive program covering front-end and back-end technologies, including React, Node.js, Python, and system design principles.',
  },
  {
    dateRange: '2024',
    title: 'Meta Front-End Developer Certificate',
    institution: 'Coursera',
    description: 'Completed a comprehensive 9-course program covering HTML, CSS, JavaScript, React, and UI/UX design fundamentals.',
  },
  {
    dateRange: '2019 - 2023',
    title: 'Bachelor of Science in Computer Science',
    institution: 'University of Technology',
    description: 'Graduated with honors, focusing on software engineering, algorithms, and database management.',
  }
];


export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(mockUserData);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically make an API call to save the data
    console.log('Saving data:', profileData);
  };

  const stats = [
    {
      title: 'Total XP',
      value: profileData.stats.xp,
      icon: <Zap className="h-5 w-5 text-amber-400" />,
    },
    {
      title: 'Projects Completed',
      value: profileData.stats.projects,
      icon: <Award className="h-5 w-5 text-blue-400" />,
    },
    {
      title: 'Current Streak',
      value: `${profileData.stats.streak} Days`,
      icon: <Flame className="h-5 w-5 text-red-400" />,
    },
    {
      title: 'Skills Mastered',
      value: profileData.stats.skillsMastered,
      icon: <Star className="h-5 w-5 text-yellow-400" />,
    },
  ];

  return (
    <TooltipProvider>
      <div className="flex-1 space-y-4 p-4 md:p-6 pt-6">
          <div className="flex items-center justify-between space-y-2">
              <h1 className="text-4xl font-bold tracking-tight font-headline">
              My Profile
              </h1>
              <UserNav />
          </div>
        {/* --- Header Section --- */}
        <div className="relative">
          <div className="h-48 rounded-t-2xl bg-gradient-to-r from-violet-900 via-indigo-900 to-slate-900"></div>
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 w-full -mt-20 px-4">
            <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
              <AvatarImage src={profileData.avatarUrl} alt={profileData.name} />
              <AvatarFallback>{profileData.avatarFallback}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              {isEditing ? (
                <Input
                  name="name"
                  value={profileData.name}
                  onChange={handleInputChange}
                  className="text-3xl font-bold bg-muted border-slate-700 mb-1"
                />
              ) : (
                <h1 className="text-3xl font-bold">{profileData.name}</h1>
              )}
              {isEditing ? (
                <Input
                  name="headline"
                  value={profileData.headline}
                  onChange={handleInputChange}
                  className="text-muted-foreground bg-muted border-slate-700"
                />
              ) : (
                <p className="text-muted-foreground">{profileData.headline}</p>
              )}
              <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 text-slate-500">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{profileData.location}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              {isEditing ? (
                <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              ) : (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex items-center gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  <Github className="h-6 w-6" />
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>GitHub</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={profileData.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>LinkedIn</p>
                </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                  <a
                    href={profileData.social.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    <Globe className="h-6 w-6" />
                  </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>Portfolio</p>
              </TooltipContent>
            </Tooltip>
        </div>

        {/* --- Stats Section --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* --- About & Skills Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    name="bio"
                    value={profileData.bio}
                    onChange={handleInputChange}
                    className="min-h-[150px]"
                  />
                ) : (
                  <p className="text-muted-foreground leading-relaxed">
                    {profileData.bio}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Top Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 px-3 py-1 rounded-full text-sm font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

          {/* --- Featured Work Section --- */}
        <div className="my-8">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
              <Code className="h-6 w-6" />
              Featured Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredProjects.map((project, index) => (
                <Card key={index} className="bg-card flex flex-col">
                  <CardHeader className="p-0">
                      <Image 
                        src={project.imageUrl} 
                        alt={project.title}
                        width={600}
                        height={400}
                        data-ai-hint={project.imageHint}
                        className="h-40 w-full object-cover rounded-t-lg"
                      />
                  </CardHeader>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tech.map(t => (
                          <Badge key={t} variant="secondary">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 mt-auto">
                      <div className="flex w-full gap-4">
                          <Button asChild variant="outline" className="w-full">
                              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="mr-2 h-4 w-4" />
                                  View Code
                              </a>
                          </Button>
                            <Button asChild className="w-full">
                              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="mr-2 h-4 w-4" />
                                  Live Demo
                              </a>
                          </Button>
                      </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
        </div>
        
          {/* --- Education & Certifications Section --- */}
        <div className="my-8">
          <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
              <GraduationCap className="h-6 w-6" />
              Education & Certifications
          </h2>
          <div className="relative border-l-2 border-slate-700 ml-4 pl-8 space-y-10">
            {educationData.map((edu, index) => (
              <div key={index} className="relative">
                  <div className="absolute -left-[42px] top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-slate-800" />
                  <p className="text-sm text-slate-400 mb-1">{edu.dateRange}</p>
                  <h3 className="font-semibold text-lg">{edu.title}</h3>
                  <p className="text-slate-400 text-sm">{edu.institution}</p>
                  <p className="text-muted-foreground mt-2 text-sm">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </TooltipProvider>
  );
}
    

    