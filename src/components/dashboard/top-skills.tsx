
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface Skill {
    name: string;
    current: number;
}

interface TopSkillsProps {
    skills: Skill[];
}

export function TopSkills({ skills }: TopSkillsProps) {
  return (
    <Card className="bg-[#151923] border-slate-800 h-full">
      <CardHeader>
        <CardTitle className="text-white">Top Skills</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {skills.slice(0, 4).map(skill => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-slate-300">{skill.name}</span>
              <span className="text-xs text-slate-400">{skill.current}%</span>
            </div>
            <Progress value={skill.current} className="h-2 [&>*]:bg-primary" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
