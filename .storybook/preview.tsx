import type { Preview } from '@storybook/nextjs-vite';
import { MotionConfig, MotionGlobalConfig } from 'motion/react';

import '../src/app/globals.css';

// 애니메이션 중간 프레임에서는 반투명 요소가 배경과 합성돼, axe가 토큰에 없는 색을 측정한다
// (예: 흰 카드가 페이드인 중이면 #ffffff가 아니라 #fcf8f3으로 읽힌다).
// 전환 시간을 0으로 강제해 스토리를 결정론적으로 만든다.
MotionGlobalConfig.skipAnimations = true;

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

  decorators: [
    (Story) => (
      <MotionConfig transition={{ duration: 0 }}>
        <Story />
      </MotionConfig>
    ),
  ],
};

export default preview;
