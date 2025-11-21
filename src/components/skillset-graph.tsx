
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { studentData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type Node = {
  id: string;
  group: string;
  status: 'mastered' | 'learning' | 'locked';
  proficiency: number;
  projects: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

type Link = {
  source: string;
  target: string;
};

const skillToNode = (skill: typeof studentData.skillScores[0]): Omit<Node, 'x' | 'y' | 'vx' | 'vy'> => {
  let status: Node['status'] = 'learning';
  if (skill.current > 80) status = 'mastered';
  if (skill.current < 40) status = 'locked';

  return {
    id: skill.name,
    group: skill.category,
    status: status,
    proficiency: skill.current,
    projects: Math.floor(Math.random() * 5), // Mock data
  };
};

const initialNodes: Omit<Node, 'x' | 'y' | 'vx' | 'vy'>[] = studentData.skillScores.map(skillToNode);

const initialLinks: Link[] = [
  { source: 'Python', target: 'DSA' },
  { source: 'Python', target: 'Network' },
  { source: 'DSA', target: 'Product Mgmt' },
  { source: 'Communication', target: 'Teamwork' },
  { source: 'Product Mgmt', target: 'Teamwork' },
];

const useForceLayout = (nodesData: Omit<Node, 'x' | 'y' | 'vx' | 'vy'>[], linksData: Link[], width: number, height: number) => {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<{ source: Node; target: Node }[]>([]);
  
  useEffect(() => {
    const initializedNodes = nodesData.map(node => ({
      ...node,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
    }));

    const nodeMap = new Map(initializedNodes.map(n => [n.id, n]));

    const initializedLinks = linksData
      .map(link => ({
        source: nodeMap.get(link.source),
        target: nodeMap.get(link.target),
      }))
      .filter(l => l.source && l.target) as { source: Node; target: Node }[];

    setNodes(initializedNodes);
    setLinks(initializedLinks);

    const simulation = () => {
      setNodes(currentNodes => {
        const newNodes = currentNodes.map(n => ({ ...n }));

        // Apply forces
        newNodes.forEach(node => {
          // Gravity towards center
          node.vx += (width / 2 - node.x) * 0.001;
          node.vy += (height / 2 - node.y) * 0.001;

          // Repulsion from other nodes
          newNodes.forEach(otherNode => {
            if (node.id === otherNode.id) return;
            const dx = node.x - otherNode.x;
            const dy = node.y - otherNode.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 100) {
              const force = 10 / (distance * distance);
              node.vx += (dx / distance) * force;
              node.vy += (dy / distance) * force;
            }
          });
        });
        
        // Apply link spring force
        initializedLinks.forEach(link => {
            const source = newNodes.find(n => n.id === link.source.id);
            const target = newNodes.find(n => n.id === link.target.id);
            if (!source || !target) return;

            const dx = target.x - source.x;
            const dy = target.y - source.y;
            const distance = Math.sqrt(dx*dx + dy*dy);
            const force = (distance - 100) * 0.01;
            
            const fx = (dx / distance) * force;
            const fy = (dy / distance) * force;

            source.vx += fx;
            source.vy += fy;
            target.vx -= fx;
            target.vy -= fy;
        });


        // Update positions
        newNodes.forEach(node => {
          node.vx *= 0.95; // Damping
          node.vy *= 0.95;

          node.x += node.vx;
          node.y += node.vy;

          // Boundary collision
          node.x = Math.max(10, Math.min(width - 10, node.x));
          node.y = Math.max(10, Math.min(height - 10, node.y));
        });

        return newNodes;
      });
    };

    const intervalId = setInterval(simulation, 30);
    return () => clearInterval(intervalId);
  }, [width, height]); // Only re-run if dimensions change

  return { nodes, links };
};


export const SkillsetGraph: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 300, height: 300 });

  useEffect(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.offsetWidth,
        height: 300, // Fixed height
      });
    }
  }, []);

  const { nodes, links } = useForceLayout(initialNodes, initialLinks, dimensions.width, dimensions.height);

  const getNodeClass = (status: Node['status']) => {
    switch (status) {
      case 'mastered':
        return 'fill-amber-400/80 stroke-amber-300';
      case 'learning':
        return 'fill-blue-500/80 stroke-blue-400';
      case 'locked':
        return 'fill-slate-600/70 stroke-slate-500';
    }
  };
  
  const getAnimationClass = (status: Node['status']) => {
     switch (status) {
      case 'mastered':
        return 'animate-pulse-glow-amber';
      case 'learning':
        return 'animate-pulse';
       default:
        return '';
    }
  }

  return (
    <TooltipProvider>
      <div ref={containerRef} className="relative w-full h-[300px]">
        <style jsx>{`
            @keyframes pulse-glow-amber {
                0%, 100% {
                    filter: drop-shadow(0 0 3px rgba(251, 191, 36, 0.6));
                }
                50% {
                    filter: drop-shadow(0 0 6px rgba(251, 191, 36, 0.3));
                }
            }
            .animate-pulse-glow-amber {
                animation: pulse-glow-amber 3s ease-in-out infinite;
            }
        `}</style>
        <svg width="100%" height="100%" viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}>
          <g className="links">
            {links.map((link, i) => (
              <line
                key={i}
                x1={link.source.x}
                y1={link.source.y}
                x2={link.target.x}
                y2={link.target.y}
                className="stroke-slate-700"
                strokeWidth="0.5"
              />
            ))}
          </g>
          <g className="nodes">
            {nodes.map(node => (
                 <Tooltip key={node.id}>
                    <TooltipTrigger asChild>
                         <g transform={`translate(${node.x},${node.y})`}>
                            <circle
                                cx="0"
                                cy="0"
                                r="8"
                                className={cn('cursor-pointer transition-all duration-300', getNodeClass(node.status), getAnimationClass(node.status))}
                                strokeWidth="1"
                            />
                             <text
                                textAnchor="middle"
                                y="20"
                                className="fill-slate-400 text-[10px] font-sans pointer-events-none"
                            >
                                {node.id}
                            </text>
                        </g>
                    </TooltipTrigger>
                    <TooltipContent>
                        <div className="text-sm">
                            <p className="font-bold">{node.id}</p>
                            <p>Proficiency: {node.proficiency}%</p>
                            <p>{node.projects} Projects Completed</p>
                        </div>
                    </TooltipContent>
                 </Tooltip>
            ))}
          </g>
        </svg>
      </div>
    </TooltipProvider>
  );
};
