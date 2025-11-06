let Haptics: any = null;

// Essayer d'importer expo-haptics de manière sécurisée
try {
  Haptics = require('expo-haptics');
} catch (error) {
  console.log('expo-haptics not available');
}

/**
 * Vibration légère pour les interactions simples
 */
export const lightImpact = async () => {
  if (!Haptics) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};

/**
 * Vibration moyenne pour les interactions importantes
 */
export const mediumImpact = async () => {
  if (!Haptics) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};

/**
 * Vibration forte pour les actions importantes
 */
export const heavyImpact = async () => {
  if (!Haptics) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};

/**
 * Vibration de succès
 */
export const successNotification = async () => {
  if (!Haptics) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};

/**
 * Vibration d'erreur
 */
export const errorNotification = async () => {
  if (!Haptics) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};

/**
 * Vibration d'avertissement
 */
export const warningNotification = async () => {
  if (!Haptics) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};

/**
 * Sélection (pour les pickers, switches, etc.)
 */
export const selection = async () => {
  if (!Haptics) return;
  try {
    await Haptics.selectionAsync();
  } catch (error) {
    // Ignore les erreurs si les haptics ne sont pas disponibles
  }
};
