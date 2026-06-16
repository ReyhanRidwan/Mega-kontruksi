/**
 * Constants for construction portfolio images
 * Automatically optimizes Cloudinary URLs with compression paths to prevent lag.
 */

export function optimizeCloudinaryUrl(url: string): string {
  if (!url) return '';
  if (url.includes('/upload/')) {
    const uploadIndex = url.indexOf('/upload/');
    const start = url.substring(0, uploadIndex + 8);
    let rest = url.substring(uploadIndex + 8);
    
    // Strip redundant q_auto/f_auto folders to apply our precise path
    if (rest.startsWith('q_auto/f_auto/')) {
      rest = rest.slice(14);
    } else if (rest.startsWith('f_auto/q_auto/')) {
      rest = rest.slice(14);
    } else if (rest.startsWith('q_auto/') || rest.startsWith('f_auto/')) {
      // Handle potential single transformations
      const firstSlash = rest.indexOf('/');
      if (firstSlash !== -1) {
        rest = rest.slice(firstSlash + 1);
      }
    }
    
    return `${start}f_auto,q_auto,w_1200,c_limit/${rest}`;
  }
  return url;
}

export const IMAGES = {
  // Home Page Assets
  home: {
    heroSlide1: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg'),
    heroSlide2: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
    layananSection: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941746/naksha-banwao-3ddHcjHmiGw-unsplash_jdslxv.jpg'),
    portfolioBefore: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941823/sebastian-herrmann-ysqlsEnWpLg-unsplash_pbv806.jpg'),
    portfolioAfter: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941801/ronnie-george-S0-e9aITeHc-unsplash_ogymgo.jpg'),
  },

  // Project Portfolio Assets
  projects: {
    project1: {
      before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941813/sandy-millar-u1KG_wZTnkg-unsplash_kglxsg.jpg'),
      after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
      gallery: [
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941776/roberto-nickson-emqnSQwQQDo-unsplash_vrhxtd.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941755/naksha-banwao-nAFuA8t5K9Y-unsplash_v8sxdy.jpg'),
      ]
    },
    project2: {
      before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941769/olek-buzunov-cm-gqu42F20-unsplash_gmblqa.jpg'),
      after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg'),
      gallery: [
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941832/serhat-beyazkaya-ayWgRkCk2sQ-unsplash_whjzpo.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941885/zac-gudakov-ztWpwTEx728-unsplash_b2wvie.jpg'),
      ]
    },
    project3: {
      before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941363/house_decoration_fgbtju.jpg'),
      after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941867/spacejoy-YI2YkyaREHk-unsplash_t2s8ka.jpg'),
      gallery: [
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg'),
      ]
    }
  },

  // Services Page Assets
  services: {
    bangunBaru: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg'),
    renovasi: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg'),
    arsitektur: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg'),
    manajemen: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg'),
  },

  // About Us Page Assets
  about: {
    team: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg'),
    founder: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778943896/15ba0e3c10587844c0e73ad425d1adcd_gedrjd.jpg'),
    placeholderMap: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200', // Premium dark minimal landscape for overlay map
  }
};
