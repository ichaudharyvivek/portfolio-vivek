import type { ISourceOptions } from '@tsparticles/engine'
import ParticlesComponent from '@tsparticles/react'
import { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useEffect, useState } from 'react'

const PARTICLES_OPTIONS: ISourceOptions = {
  fullScreen: { enable: true },
  detectRetina: true,
  particles: {
    number: {
      value: 25,
      density: { enable: true, width: 800, height: 800 },
    },
    color: { value: '#ffffff' },
    shape: { type: 'circle' },
    opacity: { value: 0.5 },
    size: { value: 3 },
    links: {
      enable: true,
      distance: 150,
      color: '#ffffff',
      opacity: 0.5,
      width: 1,
    },
    move: {
      enable: true,
      speed: 3,
      direction: 'none',
      random: false,
      straight: false,
      outModes: 'out',
    },
  },
  interactivity: {
    events: {
      onHover: { enable: false },
      onClick: { enable: false },
    },
  },
}

interface ParticlesProps {
  id: string
}

export function Particles({ id }: ParticlesProps) {
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setInit(true))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none">
      {init && (
        <ParticlesComponent
          id={id}
          options={PARTICLES_OPTIONS}
        />
      )}
    </div>
  )
}
