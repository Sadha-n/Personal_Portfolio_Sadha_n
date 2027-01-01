'use client';

import React from 'react';
import {
  siJavascript,
  siHtml5,
  siCss3,
  siReact,
  siTailwindcss,
  siHibernate,
  siSpring,
  siSpringboot,
  siMysql,
  siEclipseide,
  siApachetomcat,
  siGit,
  siGithub,
  siApachemaven,
  siOpenai,
  siGooglegemini,
  siNotebooklm,
} from 'simple-icons';
import { FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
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
  type LucideIcon,
} from 'lucide-react';

interface BrandEntry {
  icon: { path: string; title: string };
  color: string;
}

const SIMPLE_ICON_MAP: Record<string, BrandEntry> = {
  javascript: { icon: siJavascript, color: '#F7DF1E' },
  html: { icon: siHtml5, color: '#F06529' },
  css: { icon: siCss3, color: '#38BDF8' },
  react: { icon: siReact, color: '#61DAFB' },
  tailwind: { icon: siTailwindcss, color: '#38BDF8' },
  hibernate: { icon: siHibernate, color: '#D4C38D' },
  spring: { icon: siSpring, color: '#77BC1F' },
  springboot: { icon: siSpringboot, color: '#6DB33F' },
  mysql: { icon: siMysql, color: '#58A6D6' },
  mysqlworkbench: { icon: siMysql, color: '#60B6E8' },
  eclipse: { icon: siEclipseide, color: '#9D8CD6' },
  tomcat: { icon: siApachetomcat, color: '#F2B84B' },
  git: { icon: siGit, color: '#F05032' },
  github: { icon: siGithub, color: '#E8ECF1' },
  maven: { icon: siApachemaven, color: '#E36B5B' },
  chatgpt: { icon: siOpenai, color: '#34D399' },
  gemini: { icon: siGooglegemini, color: '#60A5FA' },
  notebooklm: { icon: siNotebooklm, color: '#E5E7EB' },
};

const LUCIDE_ICON_MAP: Record<string, { Component: LucideIcon; color: string }> = {
  jdbc: { Component: Database, color: '#F4B172' },
  servlets: { Component: Server, color: '#7DD3FC' },
  jsp: { Component: FileCode2, color: '#F4B172' },
  restapi: { Component: ArrowLeftRight, color: '#6EE7B7' },
  oop: { Component: Boxes, color: '#93C5FD' },
  collections: { Component: Layers, color: '#FCD34D' },
  mvc: { Component: GitBranch, color: '#F4B172' },
  dao: { Component: Workflow, color: '#7DD3FC' },
  antigravity: { Component: Sparkles, color: '#F4B172' },
};

interface TechIconProps {
  iconKey: string;
  size?: number;
  label?: string;
  className?: string;
}

export default function TechIcon({
  iconKey,
  size = 18,
  label,
  className = '',
}: TechIconProps) {
  if (iconKey === 'java' || iconKey === 'corejava') {
    return (
      <FaJava
        size={size}
        color={iconKey === 'corejava' ? '#F4B172' : '#F87171'}
        className={className}
        role="img"
        aria-label={label || 'Java'}
      />
    );
  }

  if (iconKey === 'vscode') {
    return (
      <VscVscode
        size={size}
        color="#38BDF8"
        className={className}
        role="img"
        aria-label={label || 'Visual Studio Code'}
      />
    );
  }

  const brand = SIMPLE_ICON_MAP[iconKey];
  if (brand) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={brand.color}
        className={className}
        role="img"
        aria-label={label || brand.icon.title}
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  const concept = LUCIDE_ICON_MAP[iconKey];
  if (concept) {
    const IconComponent = concept.Component;
    return (
      <IconComponent
        size={size}
        color={concept.color}
        strokeWidth={1.9}
        className={className}
        role="img"
        aria-label={label}
      />
    );
  }

  return (
    <Code2
      size={size}
      color="#F4B172"
      strokeWidth={1.9}
      className={className}
      role="img"
      aria-label={label || 'Technology'}
    />
  );
}
