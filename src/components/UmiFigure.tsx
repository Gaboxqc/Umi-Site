// An original stand-in character (not Umi's final art) until her Live2D model exists (slice 8).
// Idle motion is CSS (index.css: umi-b, umi-h, umi-e, umi-l); the mouth moves while she talks.
export function UmiFigure({ label, talking }: { label: string; talking: boolean }) {
  return (
    <svg
      role='img'
      aria-label={label}
      viewBox='0 0 400 500'
      preserveAspectRatio='xMidYMax meet'
      className='absolute right-0 bottom-0 h-[78%] w-full sm:h-[98%] sm:w-[66%]'
    >
      <defs>
        <linearGradient id='umiHair' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#4E42A8' />
          <stop offset='1' stopColor='#251E5C' />
        </linearGradient>
        <linearGradient id='umiIris' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#2E2178' />
          <stop offset='0.55' stopColor='#7B5CE6' />
          <stop offset='1' stopColor='#D2C4FF' />
        </linearGradient>
        <linearGradient id='umiHood' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#FF8A9E' />
          <stop offset='1' stopColor='#E8536E' />
        </linearGradient>
      </defs>
      <g className='umi-b'>
        <path
          className='umi-l'
          d='M104 140 C60 170 30 260 36 360 C40 420 60 460 50 490 C90 450 96 380 92 300 C90 240 100 190 118 160 Z'
          fill='url(#umiHair)'
        />
        <path
          className='umi-l'
          d='M296 140 C340 170 370 260 364 360 C360 420 340 460 350 490 C310 450 304 380 308 300 C310 240 300 190 282 160 Z'
          fill='url(#umiHair)'
        />
        <path d='M64 500 C70 425 120 385 200 380 C280 385 330 425 336 500 Z' fill='url(#umiHood)' />
        <path d='M120 396 C134 368 266 368 280 396 C258 410 142 410 120 396 Z' fill='#E8536E' />
        <path d='M178 318 L222 318 L226 388 C210 402 190 402 174 388 Z' fill='#F6C9BA' />
        <path
          d='M184 404 L180 458 M216 404 L220 458'
          stroke='#FFFFFF'
          strokeWidth='4'
          strokeLinecap='round'
        />
        <circle cx='180' cy='462' r='5' fill='#FFFFFF' />
        <circle cx='220' cy='462' r='5' fill='#FFFFFF' />
        <g className='umi-h'>
          <path
            d='M100 160 C90 60 310 60 300 160 C312 250 318 350 322 430 L78 430 C82 350 88 250 100 160 Z'
            fill='url(#umiHair)'
          />
          <path
            d='M116 182 C114 252 142 302 200 338 C258 302 286 252 284 182 C284 108 116 108 116 182 Z'
            fill='#FFE9DE'
          />
          <g transform='translate(158,238)'>
            <g className='umi-e'>
              <g transform='scale(1,1) scale(-1,1)'>
                <path
                  d='M-30 -4 C-28 -30 26 -32 30 -10 C31 16 15 32 0 32 C-18 32 -31 16 -30 -4 Z'
                  fill='#FFFFFF'
                />
                <ellipse cx='0' cy='5' rx='20' ry='26' fill='url(#umiIris)' />
                <ellipse cx='0' cy='4' rx='9' ry='13' fill='#24184F' />
                <path
                  d='M-34 -2 C-28 -33 24 -37 36 -12 L42 -19 L37 -5 C24 -27 -23 -25 -29 3 Z'
                  fill='#241C4A'
                />
                <path
                  d='M-18 30 C-6 34 8 34 18 29'
                  stroke='#9C7FB0'
                  strokeWidth='2'
                  strokeLinecap='round'
                  fill='none'
                />
              </g>
              <ellipse cx='-8' cy='-6' rx='7' ry='9' fill='#FFFFFF' />
              <circle cx='9' cy='17' r='3.5' fill='#FFFFFF' />
              <circle cx='-12' cy='14' r='1.8' fill='#FFFFFF' opacity='0.8' />
            </g>
          </g>
          <g transform='translate(242,238)'>
            <g className='umi-e'>
              <g transform='scale(1,1)'>
                <path
                  d='M-30 -4 C-28 -30 26 -32 30 -10 C31 16 15 32 0 32 C-18 32 -31 16 -30 -4 Z'
                  fill='#FFFFFF'
                />
                <ellipse cx='0' cy='5' rx='20' ry='26' fill='url(#umiIris)' />
                <ellipse cx='0' cy='4' rx='9' ry='13' fill='#24184F' />
                <path
                  d='M-34 -2 C-28 -33 24 -37 36 -12 L42 -19 L37 -5 C24 -27 -23 -25 -29 3 Z'
                  fill='#241C4A'
                />
                <path
                  d='M-18 30 C-6 34 8 34 18 29'
                  stroke='#9C7FB0'
                  strokeWidth='2'
                  strokeLinecap='round'
                  fill='none'
                />
              </g>
              <ellipse cx='-8' cy='-6' rx='7' ry='9' fill='#FFFFFF' />
              <circle cx='9' cy='17' r='3.5' fill='#FFFFFF' />
              <circle cx='-12' cy='14' r='1.8' fill='#FFFFFF' opacity='0.8' />
            </g>
          </g>
          <path
            d='M134 200 C144 193 160 192 172 197 M228 197 C240 192 256 193 266 200'
            stroke='#3B3180'
            strokeWidth='3'
            strokeLinecap='round'
            fill='none'
          />
          <ellipse cx='134' cy='282' rx='20' ry='9' fill='#FF8FA1' opacity='0.5' />
          <ellipse cx='266' cy='282' rx='20' ry='9' fill='#FF8FA1' opacity='0.5' />
          <path
            d='M124 284 l5 -7 M133 285 l5 -7 M142 284 l5 -7 M256 284 l5 -7 M265 285 l5 -7 M274 284 l5 -7'
            stroke='#F0708A'
            strokeWidth='1.6'
            strokeLinecap='round'
          />
          <path d='M199 266 L202 272' stroke='#E8A898' strokeWidth='2.5' strokeLinecap='round' />
          <g className={talking ? 'umi-m talk' : 'umi-m'}>
            <path
              d='M186 292 Q200 309 214 292 Q200 298 186 292 Z'
              fill='#A8394F'
              stroke='#7E2A3C'
              strokeWidth='2'
              strokeLinejoin='round'
            />
            <ellipse cx='200' cy='300' rx='6' ry='3' fill='#FF8FA1' />
          </g>
          <path
            d='M108 196 C100 96 300 96 292 196 L284 172 L270 214 L256 166 L236 206 L224 150 L206 210 L190 156 L172 206 L158 164 L144 212 L128 172 L118 220 Z'
            fill='url(#umiHair)'
          />
          <path
            d='M136 122 C168 102 232 102 264 122'
            stroke='#9483F2'
            strokeWidth='7'
            strokeLinecap='round'
            fill='none'
            opacity='0.75'
          />
          <path
            d='M190 112 L182 150 M222 114 L230 148'
            stroke='#2A2366'
            strokeWidth='2'
            strokeLinecap='round'
            opacity='0.6'
          />
          <path
            className='umi-l'
            d='M112 170 C96 240 104 320 96 384 C116 352 128 292 130 222 Z'
            fill='url(#umiHair)'
          />
          <path
            className='umi-l'
            d='M288 170 C304 240 296 320 304 384 C284 352 272 292 270 222 Z'
            fill='url(#umiHair)'
          />
          <path d='M200 96 C212 52 248 46 256 64 C234 62 216 78 206 100 Z' fill='#4E42A8' />
          <g transform='translate(104,148)'>
            <path
              d='M0 18 C-14 10 -16 -6 -8 -10 C-4 -12 4 -12 8 -10 C16 -6 14 10 0 18 Z'
              fill='#FF4D6D'
            />
            <path d='M-8 -10 L-4 -17 L0 -11 L4 -17 L8 -10 C4 -8 -4 -8 -8 -10 Z' fill='#3FBF7F' />
            <circle cx='-5' cy='-1' r='1.3' fill='#FFE3A3' />
            <circle cx='4' cy='1' r='1.3' fill='#FFE3A3' />
            <circle cx='-1' cy='8' r='1.3' fill='#FFE3A3' />
          </g>
          <g transform='translate(296,148)'>
            <path
              d='M0 18 C-14 10 -16 -6 -8 -10 C-4 -12 4 -12 8 -10 C16 -6 14 10 0 18 Z'
              fill='#FF4D6D'
            />
            <path d='M-8 -10 L-4 -17 L0 -11 L4 -17 L8 -10 C4 -8 -4 -8 -8 -10 Z' fill='#3FBF7F' />
            <circle cx='-5' cy='-1' r='1.3' fill='#FFE3A3' />
            <circle cx='4' cy='1' r='1.3' fill='#FFE3A3' />
            <circle cx='-1' cy='8' r='1.3' fill='#FFE3A3' />
          </g>
        </g>
      </g>
    </svg>
  )
}
