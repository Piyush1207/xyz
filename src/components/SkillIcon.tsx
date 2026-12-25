import type { IconType } from 'react-icons';
import { FaMicrochip, FaBrain, FaNetworkWired, FaProjectDiagram, FaTree, FaChartLine, FaCode } from 'react-icons/fa';
import { SiTensorflow, SiGrafana, SiPython, SiLinux, SiC, SiCplusplus, SiNvidia, SiDocker, SiKubernetes, SiSimpleicons, SiTerraform } from 'react-icons/si';

const icons: Record<string, IconType> = { FaMicrochip, FaBrain, FaNetworkWired, FaProjectDiagram, FaTree, FaChartLine, FaCode, SiTensorflow, SiGrafana, SiPython, SiLinux, SiC, SiCplusplus, SiNvidia, SiDocker, SiKubernetes, SiSimpleicons, SiTerraform, SiOpenai: FaProjectDiagram };

export default function SkillIcon({name}: {name: string | null}) {
  const Icon = name && icons[name];
  return Icon ? <Icon aria-hidden="true" size={15} /> : null;
}
