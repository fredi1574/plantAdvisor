import i18n from '@/i18n';
import { SUCCULENT_FAMILIES } from '@/services/ai/schemas';
import type {
  PlantDiagnosisResult,
  PlantIdentificationResult,
  UserPlant,
} from '@/types/plant';

export function isSucculentTaxon(family?: string, plantType?: string): boolean {
  if (plantType === 'succulent') return true;
  if (!family) return false;
  return (SUCCULENT_FAMILIES as readonly string[]).includes(
    family.toLowerCase().trim()
  );
}

/**
 * Post-processes any AI identification to guarantee succulent guardrails are active.
 */
export function enforceSucculentIdentificationGuardrails(
  result: PlantIdentificationResult
): PlantIdentificationResult {
  if (!isSucculentTaxon(result.family, result.plantType)) {
    return result;
  }

  const guardrails = result.baselineCare.succulentGuardrails;
  const minimumDryBackDays = Math.max(guardrails?.minimumDryBackDays ?? 0, 12);
  const baseWateringDays = Math.max(
    result.baselineCare.baseWateringDays ?? 0,
    minimumDryBackDays
  );

  return {
    ...result,
    baselineCare: {
      ...result.baselineCare,
      baseWateringDays,
      succulentGuardrails: {
        isSucculentOrCactus: true,
        neverMistFoliage: true,
        soakAndDryRequired: true,
        minimumDryBackDays,
        rotWarningNote:
          guardrails?.rotWarningNote?.trim() ||
          i18n.t('aiGuardrails.defaultRotWarning'),
      },
    },
  };
}

/**
 * Post-processes any AI diagnosis to guarantee succulent guardrails are never violated.
 */
export function enforceSucculentDiagnosisGuardrails(
  result: PlantDiagnosisResult,
  plantProfile: UserPlant
): PlantDiagnosisResult {
  const isSucculent = isSucculentTaxon(
    plantProfile.species.family,
    plantProfile.species.plantType
  );

  if (!isSucculent) {
    return result;
  }

  const sanitizedActions = result.recommendedActions.map((action) => {
    const lower = action.instruction.toLowerCase();
    if (
      lower.includes('mist') ||
      lower.includes('spray leaves') ||
      lower.includes('keep moist')
    ) {
      return {
        ...action,
        instruction: i18n.t('aiGuardrails.noMistInstruction'),
        rationale: i18n.t('aiGuardrails.noMistRationale'),
      };
    }
    return action;
  });

  if (!plantProfile.hasDrainageHole) {
    const hasDrainageWarning = sanitizedActions.some(
      (a) =>
        a.instruction.toLowerCase().includes('drainage') ||
        a.instruction.toLowerCase().includes('дренаж')
    );
    if (!hasDrainageWarning) {
      sanitizedActions.unshift({
        instruction: i18n.t('aiGuardrails.drainageInstruction'),
        urgency: 'immediate',
        rationale: i18n.t('aiGuardrails.drainageRationale'),
      });
    }
  }

  const enforcedInterval = Math.max(result.adjustedWateringIntervalDays, 12);

  return {
    ...result,
    adjustedWateringIntervalDays: enforcedInterval,
    recommendedActions: sanitizedActions,
    succulentGuardrailApplied:
      result.succulentGuardrailApplied ??
      i18n.t('aiGuardrails.appliedBanner', { days: enforcedInterval }),
  };
}
