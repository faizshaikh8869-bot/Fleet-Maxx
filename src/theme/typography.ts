import type { TextStyle } from 'react-native';

export const fonts = {
  sansLight: 'GeistSans-Light',
  sansRegular: 'GeistSans-Regular',
  sansMedium: 'GeistSans-Medium',
  sansSemiBold: 'GeistSans-SemiBold',
  mono: 'GeistMono-Regular',
  monoMedium: 'GeistMono-Medium',
} as const;

export const typographyMobile = {
  displayLg: { fontFamily: fonts.sansLight, fontSize: 44, fontWeight: '300', lineHeight: 48 },
  displayMd: { fontFamily: fonts.sansLight, fontSize: 30, fontWeight: '300', lineHeight: 34 },
  headingXl: { fontFamily: fonts.sansSemiBold, fontSize: 26, fontWeight: '600', lineHeight: 32 },
  headingLg: { fontFamily: fonts.sansMedium, fontSize: 22, fontWeight: '500', lineHeight: 28 },
  headingMd: { fontFamily: fonts.sansMedium, fontSize: 19, fontWeight: '500', lineHeight: 25 },
  bodyLg: { fontFamily: fonts.sansRegular, fontSize: 17, fontWeight: '400', lineHeight: 25 },
  bodyMd: { fontFamily: fonts.sansRegular, fontSize: 15, fontWeight: '400', lineHeight: 21 },
  bodyStrong: { fontFamily: fonts.sansSemiBold, fontSize: 15, fontWeight: '600', lineHeight: 21 },
  caption: { fontFamily: fonts.sansRegular, fontSize: 13, fontWeight: '400', lineHeight: 17 },
  labelSm: { fontFamily: fonts.sansSemiBold, fontSize: 11.5, fontWeight: '600', lineHeight: 15, letterSpacing: 0.4 },
} as const satisfies Record<string, TextStyle>;

export const sheetLabel: TextStyle = {
  fontFamily: fonts.sansSemiBold,
  fontSize: 11,
  fontWeight: '600',
  lineHeight: 14,
  letterSpacing: 0.66,
  textTransform: 'uppercase',
};

export const monoText: TextStyle = {
  fontFamily: fonts.mono,
  fontSize: 15,
  fontWeight: '400',
  lineHeight: 21,
};

export const monoSm: TextStyle = {
  fontFamily: fonts.monoMedium,
  fontSize: 13,
  fontWeight: '500',
  lineHeight: 17,
};

export const tabular: Pick<TextStyle, 'fontVariant'> = {
  fontVariant: ['tabular-nums'],
};
