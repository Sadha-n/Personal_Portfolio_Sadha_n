import React from 'react'
import {
  siJavascript,
  siHtml5,
  siCss3,
  siReact,
  siHibernate,
  siSpring,
  siMysql,
  siEclipseide,
  siApachetomcat,
  siGit,
  siGithub,
  siApachemaven,
  siOpenai,
  siGooglegemini,
  siNotebooklm,
} from 'simple-icons'
import { FaJava } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'
import {
  Database,
  Server,
  FileCode2,
  ArrowLeftRight,
  Boxes,
  Layers,
  GitBranch,
  Workflow,
  Sparkles,
  Code2,
} from 'lucide-react'

const SIMPLE_ICON_MAP = {
  javascript: { icon: siJavascript, color: '#D4A017' },
  html: { icon: siHtml5, color: `#${siHtml5.hex}` },
  css: { icon: siCss3, color: `#${siCss3.hex}` },
  react: { icon: siReact, color: '#087EA4' },
  hibernate: { icon: siHibernate, color: `#${siHibernate.hex}` },
  spring: { icon: siSpring, color: `#${siSpring.hex}` },
  mysql: { icon: siMysql, color: `#${siMysql.hex}` },
  mysqlworkbench: { icon: siMysql, color: `#${siMysql.hex}` },
  eclipse: { icon: siEclipseide, color: `#${siEclipseide.hex}` },
  tomcat: { icon: siApachetomcat, color: '#C2820A' },
  git: { icon: siGit, color: `#${siGit.hex}` },
  github: { icon: siGithub, color: `#${siGithub.hex}` },
  maven: { icon: siApachemaven, color: `#${siApachemaven.hex}` },
  chatgpt: { icon: siOpenai, color: '#10A37F' },
  gemini: { icon: siGooglegemini, color: '#4285F4' },
  notebooklm: { icon: siNotebooklm, color: '#18181B' },
}

const LUCIDE_ICON_MAP = {
  jdbc: { Component: Database, color: '#1E3A5F' },
  servlets: { Component: Server, color: '#1E3A5F' },
  jsp: { Component: FileCode2, color: '#1E3A5F' },
  restapi: { Component: ArrowLeftRight, color: '#1E3A5F' },
  oop: { Component: Boxes, color: '#1E3A5F' },
  collections: { Component: Layers, color: '#1E3A5F' },
  mvc: { Component: GitBranch, color: '#1E3A5F' },
  dao: { Component: Workflow, color: '#1E3A5F' },
  antigravity: { Component: Sparkles, color: '#1E3A5F' },
}

export default function TechIcon({ iconKey, size = 18, label }) {
  if (iconKey === 'java' || iconKey === 'corejava') {
    return (
      <FaJava
        size={size}
        color="#EA2D2E"
        role="img"
        aria-label={label || 'Java'}
      />
    )
  }

  if (iconKey === 'vscode') {
    return (
      <VscVscode
        size={size}
        color="#007ACC"
        role="img"
        aria-label={label || 'VS Code'}
      />
    )
  }

  const brand = SIMPLE_ICON_MAP[iconKey]
  if (brand) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={brand.color}
        role="img"
        aria-label={label || brand.icon.title}
      >
        <path d={brand.icon.path} />
      </svg>
    )
  }

  const concept = LUCIDE_ICON_MAP[iconKey]
  if (concept) {
    const IconComponent = concept.Component
    return (
      <IconComponent
        size={size}
        color={concept.color}
        strokeWidth={2}
        role="img"
        aria-label={label}
      />
    )
  }

  return (
    <Code2
      size={size}
      color="#1E3A5F"
      strokeWidth={2}
      role="img"
      aria-label={label || 'Technology'}
    />
  )
}

