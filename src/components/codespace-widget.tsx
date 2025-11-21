
'use client';

import { useEffect, useRef } from 'react';
import sdk, { type Project } from '@stackblitz/sdk';

const projectPayload: Project = {
  files: {
    'index.js': `console.log("Hello from SkillMapper!");`,
    'package.json': `{
  "name": "skillmapper-demo",
  "main": "index.js",
  "dependencies": {}
}`,
  },
  title: 'SkillMapper Playground',
  description: 'A Node.js environment for quick experiments.',
  template: 'node',
};

export function CodeSpaceWidget() {
  const embedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (embedRef.current) {
      sdk.embedProject(
        embedRef.current,
        projectPayload,
        {
          height: '100%',
          view: 'editor',
          theme: 'dark',
          openFile: 'index.js',
        }
      );
    }
  }, []);

  return <div ref={embedRef} className="h-full w-full" />;
}
