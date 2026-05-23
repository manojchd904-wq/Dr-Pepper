import { useState } from 'react';

export function useImages() {
  const [images] = useState({
    hero: '/hero_drpepper_1779548548086.png',
    cherry: '/cherry_can_1779548608115.png',
    strawberries: '/strawberries_can_1779548579997.png',
    drop: '/sneaker_drop_box_1779548625396.png',
    allFlavors: '/dr_pepper_all_flavors_1779549712449.png',
    bgPattern: '/dr_pepper_bg_pattern_1779549730018.png'
  });

  return images;
}


