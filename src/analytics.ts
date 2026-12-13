import * as amplitude from '@amplitude/analytics-browser';

const apiKey = import.meta.env.VITE_AMPLITUDE_API_KEY;
const isEnabled = !!apiKey;

if (isEnabled) {
  amplitude.init(apiKey, {
    autocapture: {
      attribution: true, // utm_*, referrer (인스타 유입 구분)
      pageViews: true,
      sessions: true,
      elementInteractions: false, // 링크 클릭은 아래에서 의미 있는 이름으로 직접 보낸다
    },
  });
}

export const AnalyticsEvent = {
  LINK_CLICKED: 'Link Clicked',
} as const;

export type LinkClickedProperties = {
  link_id: string;
  link_url: string;
  position: number;
};

/** 이벤트 전송을 기다리되, 느려도 이동은 막지 않는다 */
export async function trackLinkClicked(props: LinkClickedProperties) {
  if (!isEnabled) {
    console.debug('[analytics:disabled]', AnalyticsEvent.LINK_CLICKED, props);
    return;
  }
  const sent = amplitude.track(AnalyticsEvent.LINK_CLICKED, props).promise;
  await Promise.race([sent, new Promise((r) => setTimeout(r, 400))]);
}
