import { NativeModules } from 'react-native';

const { KlippaIdentityVerificationSdk } = NativeModules;

export default KlippaIdentityVerificationSdk

export interface FailureReason {
    /** nfc, mrz, document_capture, document_validation, selfie or session */
    step: string
    reason: string
    /** 1-based, Nth entry with the same step in this session */
    attempt: number
    /** epoch milliseconds */
    timestamp: number
}

/**
 * Resolves `null` (as before) unless `isDebug` is true, then `{ failureReasons }`
 * (read it with `getFailureReasons`). Rejections carry `userInfo.failureReasons`
 * only when `isDebug` is true.
 */
export function startSession(builder: IdentityBuilder, sessionToken: string): Promise<void> {
    return KlippaIdentityVerificationSdk.startSession(builder, sessionToken)
}

/** Failure reasons from the resolved value of `startSession` or a rejection. `[]` when absent (e.g. `isDebug` is off). */
export function getFailureReasons(value: unknown): Array<FailureReason> {
    const v = value as any
    const reasons = v?.failureReasons ?? v?.userInfo?.failureReasons
    if (!Array.isArray(reasons)) {
        return []
    }
    return reasons.filter((r: any) =>
        r !== null && typeof r === 'object' &&
        typeof r.step === 'string' && typeof r.reason === 'string' &&
        typeof r.attempt === 'number' && typeof r.timestamp === 'number')
}

export enum KIVLanguage {
    English = "English",
    Dutch = "Dutch",
    Spanish = "Spanish",
    German = "German",
    French = "French"
}

export class KIVFonts {
    fontName?: string
    boldFontName?: string
}

export class KIVColors {
    textColor?: string;

    backgroundColor?: string;

    buttonSuccessColor?: string;

    buttonErrorColor?: string;

    buttonOtherColor?: string;

    progressBarBackground?: string;

    progressBarForeground?: string;
}

export class IdentityBuilder {

    colors: KIVColors = new KIVColors()

    fonts: KIVFonts = new KIVFonts()

    language?: KIVLanguage

    verifyIncludeList?: Array<string>

    verifyExcludeList?: Array<string>

    validationIncludeList?: Array<string>

    validationExcludeList?: Array<string>

    hasIntroScreen?: boolean

    hasSuccessScreen?: boolean

    isDebug?: boolean

    retryThreshold?: number

    enableAutoCapture?: boolean

    allowCameraOnNFCTask?: boolean

    exitOnRetryThresholdReached?: boolean

    nfcTimeoutThreshold?: number
}

