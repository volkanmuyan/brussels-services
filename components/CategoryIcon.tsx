import * as Icons from 'lucide-react';
import { LucideProps } from 'lucide-react';

interface CategoryIconProps extends LucideProps {
  name: string;
}

export default function CategoryIcon({ name, ...props }: CategoryIconProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (Icons as unknown as Record<string, React.ComponentType<any>>)[name];
  if (!Icon) {
    return <Icons.Wrench {...props} />;
  }
  return <Icon {...props} />;
}
