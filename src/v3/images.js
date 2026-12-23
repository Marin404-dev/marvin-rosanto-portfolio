import heroPhoto from '../assets/v3/marvin-night-full.webp';
import heroPhotoTall from '../assets/v3/marvin-night-tall.webp';
import kinsenasDevice from '../assets/v3/kinsenas-device.webp';
import kinsenasThumb from '../assets/v3/kinsenas-thumb.webp';
import kinsenasGlow from '../assets/v3/kinsenas-glow.webp';
import lokalistDevice from '../assets/v3/lokalist-device.webp';
import lokalistThumb from '../assets/v3/lokalist-thumb.webp';
import lokalistGlow from '../assets/v3/lokalist-glow.webp';
import portfolioThumb from '../assets/v3/portfolio-thumb.webp';
import portfolioV1Device from '../assets/v3/portfolio-v1-device.webp';
import portfolioV1Glow from '../assets/v3/portfolio-v1-glow.webp';
import portfolioV2Device from '../assets/v3/portfolio-v2-device.webp';
import portfolioV2Glow from '../assets/v3/portfolio-v2-glow.webp';
import portfolioV3Device from '../assets/v3/portfolio-v3-device.webp';
import portfolioV3Glow from '../assets/v3/portfolio-v3-glow.webp';
import laundryDevice from '../assets/v3/laundry-device.webp';
import laundryThumb from '../assets/v3/laundry-thumb.webp';
import laundryGlow from '../assets/v3/laundry-glow.webp';
import pmaDevice from '../assets/v3/pma-device.webp';
import pmaThumb from '../assets/v3/pma-thumb.webp';
import pmaGlow from '../assets/v3/pma-glow.webp';
import ultraparkDevice from '../assets/v3/ultrapark-device.webp';
import ultraparkThumb from '../assets/v3/ultrapark-thumb.webp';
import ultraparkGlow from '../assets/v3/ultrapark-glow.webp';

import aboutPortrait from '../assets/v3/about-portrait.webp';
import contactLights from '../assets/v3/contact-lights.webp';
import smartCity from '../assets/v3/smartcity.webp';
import tcsAward from '../assets/v3/tcs-award.webp';
import tcsTeam from '../assets/v3/tcs-team.webp';
import certOne from '../assets/v3/cert-1.webp';
import certTwo from '../assets/v3/cert-2.webp';
import certThree from '../assets/v3/cert-3.webp';
import certFour from '../assets/v3/cert-4.webp';

// Phones get their own tall crop so the photo is not stretched.
export { heroPhoto, heroPhotoTall, aboutPortrait, contactLights };

// `position` aims the 4:3 crop when the middle of the photo is not the subject.
export const COMPETITION_PHOTOS = [
  { src: smartCity, alt: 'The ParkInTell team at the Baguio Smart City Challenge 2024' },
  { src: tcsAward, alt: 'Team Career Catalyst on stage receiving the third place award at the TCS Sustainathon' },
  { src: tcsTeam, alt: 'Team Career Catalyst together in Bonifacio Global City', position: '50% 90%' },
];

// Same order as ACHIEVEMENTS.certifications.
export const CERTIFICATE_IMAGES = [certOne, certTwo, certThree, certFour];

// Per project: a device mockup for the frame, a screen thumbnail for the list, and a blurred glow for the light around it.
// A project with several screens keeps a device and glow per screen id instead.
export const PROJECT_IMAGES = {
  kinsenas: { device: kinsenasDevice, thumb: kinsenasThumb, glow: kinsenasGlow },
  lokalist: { device: lokalistDevice, thumb: lokalistThumb, glow: lokalistGlow },
  portfolio: {
    thumb: portfolioThumb,
    screens: {
      v1: { device: portfolioV1Device, glow: portfolioV1Glow },
      v2: { device: portfolioV2Device, glow: portfolioV2Glow },
      v3: { device: portfolioV3Device, glow: portfolioV3Glow },
    },
  },
  laundry: { device: laundryDevice, thumb: laundryThumb, glow: laundryGlow },
  pma: { device: pmaDevice, thumb: pmaThumb, glow: pmaGlow },
  ultrapark: { device: ultraparkDevice, thumb: ultraparkThumb, glow: ultraparkGlow },
};
