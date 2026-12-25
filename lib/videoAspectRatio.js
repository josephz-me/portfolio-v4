const aspectRatios = {
  'project-covers/apple.mp4': '1944 / 1222',
  'project-covers/brain-nested-query.mp4': '1572 / 1570',
  'project-covers/pixel-push.mp4': '2878 / 1750',
  'project-covers/thinkspace.mp4': '16 / 9',
  'work/azuki/cp-badges.mp4': '2724 / 1474',
  'work/azuki/cp-highlights.mp4': '1976 / 682',
  'work/azuki/cp-slideshow.mp4': '3020 / 1726',
  'work/azuki/s2-reveal-animation.mp4': '3024 / 1804',
  'work/brain/fluid-search.mp4': '1118 / 1886',
  'work/brain/followup-queries-zoomed.mp4': '1282 / 1558',
  'work/brain/followup-queries.mp4': '952 / 1556',
  'work/brain/food-preferences.mp4': '1064 / 1796',
  'work/brain/reorder-suggestions.mp4': '1064 / 1796',
  'work/experiments/contextual-media.mp4': '2022 / 1314',
  'work/metalink/global-navbar.mp4': '2704 / 1626',
};

export function getVideoAspectRatio(src) {
  const path = src?.replace(/^\//, '');
  return Object.hasOwn(aspectRatios, path) ? aspectRatios[path] : '16 / 9';
}
