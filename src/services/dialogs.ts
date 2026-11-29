import { Alert, Platform } from 'react-native';

import i18n from '@/i18n';

interface ConfirmActionOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

/**
 * Displays a native confirmation Alert on iOS/Android or `window.confirm` on Web.
 */
export function confirmAction({
  title,
  message,
  confirmLabel,
  destructive = false,
  onConfirm,
}: ConfirmActionOptions): void {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(message)) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: i18n.t('common.cancel'), style: 'cancel' },
    {
      text: confirmLabel ?? i18n.t('common.confirm'),
      style: destructive ? 'destructive' : 'default',
      onPress: onConfirm,
    },
  ]);
}
