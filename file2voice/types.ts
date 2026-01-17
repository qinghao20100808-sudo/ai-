export interface TtsParams {
  voice: string;
  rate: string;
  volume: string;
}

export interface ExtractResponse {
  text: string;
}

export interface SpeakResponse {
  mp3_url: string;
}

export interface SpeakRequestBody extends TtsParams {
  text: string;
}

export const VOICE_OPTIONS = [
  { value: 'zh-CN-XiaoxiaoNeural', label: '晓晓 (女声 - 温暖)' },
  { value: 'zh-CN-YunxiNeural', label: '云希 (男声 - 活泼)' },
  { value: 'zh-CN-YunjianNeural', label: '云健 (男声 - 运动)' },
  { value: 'zh-CN-LiaoningNeural', label: '辽宁 (女声 - 方言)' },
];

export const RATE_OPTIONS = [
  { value: '-20%', label: '慢速 (-20%)' },
  { value: '-10%', label: '稍慢 (-10%)' },
  { value: '+0%', label: '正常' },
  { value: '+10%', label: '稍快 (+10%)' },
  { value: '+20%', label: '快速 (+20%)' },
];

export const VOLUME_OPTIONS = [
  { value: '-20%', label: '轻柔 (-20%)' },
  { value: '+0%', label: '正常' },
  { value: '+20%', label: '响亮 (+20%)' },
];