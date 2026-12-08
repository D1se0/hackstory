import { geoGraticule10 } from 'd3-geo';
import { forwardRef, memo, useImperativeHandle, useRef } from 'react';
import type { Camera, Size } from '../../engine/camera';
import { cx } from '../../utils/cx';
import { pathFor } from './geo';
import { REGIONS } from './useWorld';
import type { World } from './useWorld';

const graticule = pathFor(geoGraticule10()) ?? '';
const sphere = pathFor({ type: 'Sphere' }) ?? '';

export interface WorldMapHandle {
  apply: (camera: Camera, size: Size, moving: boolean) => void;
}

interface WorldMapProps {
  world: World | null;
  booting: boolean;
}

export const WorldMap = memo(
  forwardRef<WorldMapHandle, WorldMapProps>(function WorldMap({ world, booting }, ref) {
    const group = useRef<SVGGElement>(null);
    const pattern = useRef<SVGPatternElement>(null);

    useImperativeHandle(ref, () => ({
      apply(camera, size, moving) {
        // Durante el vuelo se omite el halo de las costas, lo más caro de repintar.
        group.current?.classList.toggle('is-moving', moving);
        group.current?.setAttribute(
          'transform',
          `translate(${size.width / 2} ${size.height / 2}) scale(${camera.scale}) translate(${-camera.x} ${-camera.y})`,
        );
        // Los puntos de la tierra mantienen su tamaño en pantalla.
        pattern.current?.setAttribute('patternTransform', `scale(${1 / camera.scale})`);
      },
    }));

    return (
      <svg
        className={cx('world-map absolute inset-0 size-full', booting && 'is-booting')}
        aria-hidden="true"
      >
        <defs>
          <pattern ref={pattern} id="land-dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.15" fill="var(--color-cyan)" fillOpacity="0.55" />
          </pattern>
        </defs>
        <g ref={group}>
          <path d={sphere} className="map-sphere" vectorEffect="non-scaling-stroke" />
          <path d={graticule} className="map-graticule" vectorEffect="non-scaling-stroke" />
          {world &&
            REGIONS.map((region, index) => (
              <g
                key={region}
                className="map-region"
                style={{ animationDelay: `${0.4 + index * 0.45}s` }}
              >
                <path d={world[region]} className="map-glow" vectorEffect="non-scaling-stroke" />
                <path d={world[region]} fill="url(#land-dots)" />
                <path d={world[region]} className="map-border" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
        </g>
      </svg>
    );
  }),
);
