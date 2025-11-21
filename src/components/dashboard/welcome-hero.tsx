
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function WelcomeHero() {
  return (
    <Card className="bg-[#151923] border-slate-800 h-full flex flex-col justify-between">
      <CardContent className="p-6">
        <h2 className="text-3xl font-bold text-white">Hello, Alex</h2>
        <p className="text-slate-400 mt-2">
          "The best way to predict the future is to create it." - Peter Drucker
        </p>
      </CardContent>
      <div className="p-6 pt-0">
        <Button className="bg-primary hover:bg-primary/90 text-white">
          Resume React Course
        </Button>
      </div>
    </Card>
  );
}
