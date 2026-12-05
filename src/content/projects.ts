export const projects = [
  {
    id: 'my-caddie',
    name: 'My Caddie',
    description:
      'Turning my practice shots into a little help choosing the next club.',
    focus: [
      'Visualizing shot dispersion and distance trends by club',
      'Using carry and total distance stats to recommend clubs',
      'Testing carry predictions on later practice sessions',
    ],
    showcase: 'https://emmatyy19.github.io/club-picker/',
    linkLabel: 'Try the demo',
    repository: 'https://github.com/emmatyy19/club-picker',
  },
  {
    id: 'usagi-shelf',
    name: 'Usagi Shelf',
    description:
      'A home for my Usagi collection, and an excuse to learn how to tell the dolls apart with photos.',
    focus: [
      'Fine-tuning the DINOv2 vision model',
      'Training a classification head to identify individual dolls',
      'Testing prototype matching and detection of unfamiliar dolls',
    ],
    showcase: 'https://emmatyy19.github.io/usagi-visual-identifier/',
    linkLabel: 'Browse the collection',
    repository: 'https://github.com/emmatyy19/usagi-visual-identifier',
  },
] as const
