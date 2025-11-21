
'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { certifications } from '@/lib/data';
import { Icons } from './icons';
import { Award } from 'lucide-react';
import { Card } from './ui/card';
import { useRef } from 'react';
import { useContainerQuery } from '@/hooks/use-container-query';
import { cn } from '@/lib/utils';

export function CertificationVault() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width } = useContainerQuery(containerRef, 100);

  const basis = width < 300 ? 'basis-1/2' : 'basis-1/3';

  return (
    <div ref={containerRef} className="w-full h-full flex items-center">
    <Carousel
      opts={{
        align: 'start',
        loop: certifications.length > 3,
      }}
      className="w-full"
    >
      <CarouselContent>
        {certifications.map((cert, index) => {
          const Icon = Icons[cert.icon as keyof typeof Icons];
          return (
            <CarouselItem key={index} className={cn(basis)}>
              <div className="p-1">
                <Card className="flex flex-col items-center justify-center p-4 md:p-6 aspect-square bg-muted/50">
                  <div className="p-3 rounded-full bg-background mb-2">
                    {Icon ? (
                      <Icon className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                    ) : (
                      <Award className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                    )}
                  </div>
                  <p className="text-xs md:text-sm font-semibold text-center">{cert.title}</p>
                   <p className="text-[10px] md:text-xs text-muted-foreground">Verified</p>
                </Card>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious className='-left-2 md:-left-4' />
      <CarouselNext className='-right-2 md:-right-4' />
    </Carousel>
    </div>
  );
}
