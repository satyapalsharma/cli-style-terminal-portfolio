'use client';

import type { CommandResult } from '@/types/commands';
import type { Project } from '@/types/project';

interface OutputDisplayProps {
  output: CommandResult[];
  onProjectSelect?: (project: Project) => void;
}

export function OutputDisplay({ output, onProjectSelect }: OutputDisplayProps) {
  return (
    <div className="space-y-2">
      {output.map((result, index) => {
        if (result.type === 'text') {
          return (
            <div key={index} className="whitespace-pre-wrap break-words">
              <pre>{result.text}</pre>
            </div>
          );
        }

        if (result.type === 'project-list') {
          return (
            <div key={index} className="space-y-1">
              {result.projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => onProjectSelect?.(project)}
                  className="block text-left hover:underline"
                >
                  {project.name}
                </button>
              ))}
            </div>
          );
        }

        if (result.type === 'project-detail') {
          return null;
        }

        return null;
      })}
    </div>
  );
}
