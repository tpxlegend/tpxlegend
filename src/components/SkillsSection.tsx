import StackBreakdown3D from './StackBreakdown3D';

interface SkillsSectionProps {
  isDarkMode: boolean;
}

export default function SkillsSection({ isDarkMode }: SkillsSectionProps) {
  return <StackBreakdown3D isDarkMode={isDarkMode} />;
}
