import { useRive } from '@rive-app/react-canvas'
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react'
import UnicornScene from 'unicornstudio/react'

const unicornProjectId = import.meta.env.VITE_UNICORN_PROJECT_ID
const riveSource = import.meta.env.VITE_RIVE_SRC

export function ChaiShader() {
  return (
    <div className="chai-shader" aria-hidden="true">
      <ShaderGradientCanvas pixelDensity={1} fov={45} lazyLoad>
        <ShaderGradient
          animate="on"
          type="plane"
          shader="defaults"
          color1="#c96b32"
          color2="#e6b879"
          color3="#69765a"
          uSpeed={0.18}
          uStrength={2.2}
          uDensity={1.1}
          uFrequency={3}
          grain="on"
          grainBlending={0.12}
          brightness={0.7}
        />
      </ShaderGradientCanvas>
    </div>
  )
}

export function UnicornBackdrop() {
  if (!unicornProjectId) return null
  return (
    <div className="unicorn-backdrop" aria-hidden="true">
      <UnicornScene
        projectId={unicornProjectId}
        width="100%"
        height="100%"
        scale={0.65}
        dpi={1}
        fps={30}
        showPlaceholderWhileLoading={false}
      />
    </div>
  )
}

function RivePlayer({ src }: { src: string }) {
  const { RiveComponent } = useRive({ src, autoplay: true })
  return <RiveComponent aria-label="Animated chai cup illustration" />
}

export function RiveChai() {
  if (!riveSource) return null
  return <div className="rive-chai"><RivePlayer src={riveSource} /></div>
}
