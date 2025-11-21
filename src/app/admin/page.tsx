import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { UserNav } from '@/components/user-nav';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Shield, SlidersHorizontal, Thermometer, Zap } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-6 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-4xl font-bold tracking-tight font-headline">
          Admin Panel
        </h1>
        <UserNav />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <SlidersHorizontal className="h-5 w-5" />
                Configuration Management
            </CardTitle>
            <CardDescription>
              Promote new readiness formulas and manage active configurations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Active Readiness Formula</Label>
              <div className="flex items-center gap-2 mt-1">
                <p className="font-mono text-sm p-2 bg-muted rounded-md">readiness_formula_v1.2</p>
                <Badge variant="default" className="bg-green-600">
                  <CheckCircle className="h-3 w-3 mr-1" /> Active
                </Badge>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-2">Promote Configuration</h3>
               <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="config-version">Configuration to Promote</Label>
                        <Select>
                            <SelectTrigger id="config-version">
                                <SelectValue placeholder="Select a staged version" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="v2.0_staged">readiness_v2.0 (staged)</SelectItem>
                                <SelectItem value="v2.1_staged">readiness_v2.1 (staged)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="rollout-fraction">Rollout Fraction</Label>
                        <Input id="rollout-fraction" type="number" placeholder="e.g., 0.5 for 50%" min="0" max="1" step="0.01" />
                        <p className="text-xs text-muted-foreground">Enter a value between 0 (0%) and 1 (100%).</p>
                    </div>
                    <Button>
                        <Shield className="mr-2 h-4 w-4"/>
                        Promote to Production
                    </Button>
               </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Feature Flags
            </CardTitle>
            <CardDescription>
              Enable or disable features across the platform in real-time.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between space-x-2 p-2 rounded-lg hover:bg-muted">
              <Label htmlFor="dashboard-v2" className="flex flex-col space-y-1">
                <span>Dashboard V2</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  New and improved student dashboard layout.
                </span>
              </Label>
              <Switch id="dashboard-v2" />
            </div>
            <div className="flex items-center justify-between space-x-2 p-2 rounded-lg hover:bg-muted">
              <Label htmlFor="new-task-generator" className="flex flex-col space-y-1">
                <span>New Task Generator</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Use the v3 AI task generation model.
                </span>
              </Label>
              <Switch id="new-task-generator" defaultChecked />
            </div>
            <div className="flex items-center justify-between space-x-2 p-2 rounded-lg hover:bg-muted">
              <Label htmlFor="github-integration" className="flex flex-col space-y-1">
                <span>GitHub Integration</span>
                 <span className="font-normal leading-snug text-muted-foreground">
                  Allow students to link their GitHub accounts.
                </span>
              </Label>
              <Switch id="github-integration" />
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Thermometer className="h-5 w-5" />
                    AI Gateway Health
                </CardTitle>
                <CardDescription>Monitor the status and performance of the AI gateway circuit breaker.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center">
                    <p className="text-sm text-muted-foreground">Circuit Breaker State</p>
                    <Badge className="text-lg mt-1 bg-green-600 hover:bg-green-700">CLOSED</Badge>
                    <p className="text-xs text-muted-foreground mt-2">All requests are passing through.</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold text-center">Primary Model (gemini-2.5-flash)</h4>
                     <div className="grid grid-cols-2 gap-2 text-center mt-2">
                        <div>
                            <p className="text-xs text-muted-foreground">Errors</p>
                            <p className="text-2xl font-bold">0</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Latency p99</p>
                            <p className="text-2xl font-bold">1.2s</p>
                        </div>
                     </div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold text-center">Fallback Model (gemini-2.0-flash)</h4>
                     <div className="grid grid-cols-2 gap-2 text-center mt-2">
                        <div>
                            <p className="text-xs text-muted-foreground">Errors</p>
                            <p className="text-2xl font-bold">0</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Latency p99</p>
                            <p className="text-2xl font-bold">2.1s</p>
                        </div>
                     </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
