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

export interface IdentityResult {
    /** Always present. Empty unless `isDebug` is true. */
    failureReasons: Array<FailureReason>
}

/** Rejections also carry `userInfo.failureReasons` (empty unless `isDebug` is true). */
export function startSession(builder: IdentityBuilder, sessionToken: string): Promise<IdentityResult> {
    return KlippaIdentityVerificationSdk.startSession(builder, sessionToken)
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

