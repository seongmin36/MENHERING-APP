import type { Preview } from '@storybook/nextjs-vite';

import '../src/app/globals.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    // 실제 앱 배경(bg-sand) 위에서 렌더해야 대비/그림자가 프로덕션과 같아진다
    backgrounds: {
      options: {
        sand: { name: 'sand', value: '#f7ede0' },
        white: { name: 'white', value: '#ffffff' },
      },
    },

    // 'error' - axe-core 위반을 테스트 실패로 처리해 CI에서 막는다
    a11y: {
      test: 'error',
    },
  },

  initialGlobals: {
    backgrounds: { value: 'sand' },
  },
};

export default preview;
