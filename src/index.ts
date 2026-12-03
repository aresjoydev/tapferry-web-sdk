/// TapFerry Web SDK
///
/// 웹 페이지에서 딥링크 파라미터 추출, 이벤트 추적, 스마트 앱 배너를 제공합니다.
///
/// ```typescript
/// import { TapFerryWebSDK } from 'tapferry-web-sdk';
///
/// TapFerryWebSDK.init({ apiKey: 'YOUR_API_KEY' });
/// TapFerryWebSDK.track('purchase', { revenue: 29900 });
/// ```

export { TapFerryWebSDK } from './TapFerryWebSDK';
export { NetworkClient } from './NetworkClient';
export { EventTracker } from './EventTracker';
export { BannerManager } from './BannerManager';

export type {
  TapFerryConfig,
  DeepLinkData,
  EventPayload,
  BannerOptions,
  DeferredError,
  DeferredMatchOutcome,
  DeferredMatchResult,
  Platform,
  PaymentInitiatedArgs,
  PaymentInitiatedResult,
  CreateLinkExtraOptions,
} from './types';
