import {
  SiPython,
  SiFlask,
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiFirebase,
} from 'react-icons/si'

const iconMap = {
  python: { Icon: SiPython, color: '#3776AB' },
  flask: { Icon: SiFlask, color: '#000000' },
  java: { Icon: SiOpenjdk, color: '#ED8B00' },
  springboot: { Icon: SiSpringboot, color: '#6DB33F' },
  react: { Icon: SiReact, color: '#61DAFB' },
  reactnative: { Icon: SiReact, color: '#61DAFB' },
  postgresql: { Icon: SiPostgresql, color: '#4169E1' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  firebase: { Icon: SiFirebase, color: '#FFCA28' },
}

export default function ToolIcon({ id, className = 'w-7 h-7' }) {
  const entry = iconMap[id]
  if (!entry) return null
  const { Icon, color } = entry
  return <Icon className={className} style={{ color }} aria-hidden />
}