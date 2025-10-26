import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface ToolCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export default function ToolCard({ icon: Icon, title, description, color }: ToolCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-gray-200 hover:border-gray-300">
      <CardContent className="p-6 flex flex-col items-center text-center gap-3">
        <div
          className={`w-16 h-16 rounded-lg flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="h-8 w-8 text-white" />
        </div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
}
