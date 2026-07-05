import React from 'react';
import Lottie from 'lottie-react';

// Sourcing: rotating gold cross/square clover
const sourcingJSON = {
  v: "5.5.2",
  fr: 30,
  ip: 0,
  op: 30,
  w: 100,
  h: 100,
  nm: "Sourcing",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Clover",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 30 }
          ]
        },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "rc",
              s: { a: 0, k: [26, 26] },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 6 },
              nm: "Leaf1"
            },
            {
              ty: "st",
              c: { a: 0, k: [0.796, 0.616, 0.024, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.5 },
              nm: "Stroke1"
            }
          ]
        }
      ],
      ip: 0,
      op: 30,
      st: 0,
      bm: 0
    }
  ]
};

// Safety: pulsing circle/shield
const safetyJSON = {
  v: "5.5.2",
  fr: 30,
  ip: 0,
  op: 30,
  w: 100,
  h: 100,
  nm: "Safety",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Pulse",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [85, 85, 100], e: [115, 115, 100] },
            { t: 15, s: [115, 115, 100], e: [85, 85, 100] },
            { t: 30 }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              s: { a: 0, k: [32, 32] },
              p: { a: 0, k: [0, 0] },
              nm: "Circle"
            },
            {
              ty: "st",
              c: { a: 0, k: [0.796, 0.616, 0.024, 1] },
              w: { a: 0, k: 2.5 }
            }
          ]
        }
      ],
      ip: 0,
      op: 30,
      st: 0,
      bm: 0
    }
  ]
};

// Efficiency: counter-rotating inner/outer parts
const efficiencyJSON = {
  v: "5.5.2",
  fr: 30,
  ip: 0,
  op: 30,
  w: 100,
  h: 100,
  nm: "Efficiency",
  ddd: 0,
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Ring",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [-360] },
            { t: 30 }
          ]
        },
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              s: { a: 0, k: [30, 30] },
              p: { a: 0, k: [0, 0] }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.796, 0.616, 0.024, 1] },
              w: { a: 0, k: 2.5 }
            }
          ]
        }
      ],
      ip: 0,
      op: 30,
      st: 0
    }
  ]
};

// Support: bouncing target leaf
const supportJSON = {
  v: "5.5.2",
  fr: 30,
  ip: 0,
  op: 30,
  w: 100,
  h: 100,
  nm: "Support",
  ddd: 0,
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Bounce",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [50, 54, 0], e: [50, 46, 0] },
            { t: 15, s: [50, 46, 0], e: [50, 54, 0] },
            { t: 30 }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "rc",
              s: { a: 0, k: [26, 26] },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 13 }
            },
            {
              ty: "st",
              c: { a: 0, k: [0.796, 0.616, 0.024, 1] },
              w: { a: 0, k: 2.5 }
            }
          ]
        }
      ],
      ip: 0,
      op: 30,
      st: 0
    }
  ]
};

interface LottieIconProps {
  type: 'sourcing' | 'safety' | 'efficiency' | 'support';
  className?: string;
}

export const LottieIcon: React.FC<LottieIconProps> = ({ type, className = "w-10 h-10 md:w-12 md:h-12" }) => {
  const getAnimationData = () => {
    switch (type) {
      case 'sourcing':
        return sourcingJSON;
      case 'safety':
        return safetyJSON;
      case 'efficiency':
        return efficiencyJSON;
      case 'support':
        return supportJSON;
    }
  };

  return (
    <div className={className}>
      <Lottie 
        animationData={getAnimationData()} 
        loop={true} 
        autoplay={true} 
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};
