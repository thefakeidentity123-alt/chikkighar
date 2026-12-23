import {
  IconArrowDown as TablerIconArrowDown,
  IconArrowRight as TablerIconArrowRight,
  IconArrowUp as TablerIconArrowUp,
  IconAward as TablerIconAward,
  IconBrandWhatsapp as TablerIconBrandWhatsapp,
  IconCheck as TablerIconCheck,
  IconClock as TablerIconClock,
  IconCopy as TablerIconCopy,
  IconLeaf as TablerIconLeaf,
  IconMap as TablerIconMap,
  IconMapPin as TablerIconMapPin,
  IconMinus as TablerIconMinus,
  IconNavigation as TablerIconNavigation,
  IconPhone as TablerIconPhone,
  IconPlus as TablerIconPlus,
  IconSatellite as TablerIconSatellite,
  IconShieldCheck as TablerIconShieldCheck,
  IconShoppingBag as TablerIconShoppingBag,
  IconSparkles as TablerIconSparkles,
  IconStar as TablerIconStar,
  IconTruck as TablerIconTruck,
  IconX as TablerIconX,
} from '@tabler/icons-react';

function withTablerDefaults(TablerIcon) {
  return function TablerIconWrapper({ size = 18, stroke = 2, ...props }) {
    return (
      <TablerIcon
        size={size}
        stroke={stroke}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  };
}

export const IconArrowDown = withTablerDefaults(TablerIconArrowDown);
export const IconArrowRight = withTablerDefaults(TablerIconArrowRight);
export const IconArrowUp = withTablerDefaults(TablerIconArrowUp);
export const IconAward = withTablerDefaults(TablerIconAward);
export const IconBrandWhatsapp = withTablerDefaults(TablerIconBrandWhatsapp);
export const IconCheck = withTablerDefaults(TablerIconCheck);
export const IconClock = withTablerDefaults(TablerIconClock);
export const IconCopy = withTablerDefaults(TablerIconCopy);
export const IconLeaf = withTablerDefaults(TablerIconLeaf);
export const IconMap = withTablerDefaults(TablerIconMap);
export const IconMapPin = withTablerDefaults(TablerIconMapPin);
export const IconMinus = withTablerDefaults(TablerIconMinus);
export const IconNavigation = withTablerDefaults(TablerIconNavigation);
export const IconPhone = withTablerDefaults(TablerIconPhone);
export const IconPlus = withTablerDefaults(TablerIconPlus);
export const IconSatellite = withTablerDefaults(TablerIconSatellite);
export const IconShieldCheck = withTablerDefaults(TablerIconShieldCheck);
export const IconShoppingBag = withTablerDefaults(TablerIconShoppingBag);
export const IconSparkles = withTablerDefaults(TablerIconSparkles);
export const IconStar = withTablerDefaults(TablerIconStar);
export const IconTruck = withTablerDefaults(TablerIconTruck);
export const IconX = withTablerDefaults(TablerIconX);
