import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { useAppTheme } from '@/contexts/theme-context';

export default function ScanScreen() {
  const { colors } = useAppTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedValue, setScannedValue] = useState<string | null>(null);

  if (!permission) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <ScreenHeader title="QR Scanner Node" />
        <View style={styles.centered}>
          <ActivityIndicator color="#1878C9" size="large" />
        </View>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <ScreenHeader title="QR Scanner Node" />
        <View style={styles.centered}>
          <Text style={[styles.permissionText, { color: colors.text }]}>
            We need your permission to show the camera scanner node.
          </Text>
          <TouchableOpacity style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>Grant Camera Permission</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScreenHeader title="QR Scanner Node" />
      <View style={styles.cameraContainer}>
        {!scannedValue && (
          <CameraView
            style={StyleSheet.absoluteFill}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={({ data }) => setScannedValue(data)}
          />
        )}

        {!scannedValue && (
          <View style={styles.scanGuide} pointerEvents="none">
            <View style={styles.corner} />
          </View>
        )}

        <View style={styles.overlay} pointerEvents="box-none">
          {scannedValue ? (
            <Ionicons name="checkmark-circle" size={96} color="#3DDC84" style={styles.overlayIcon} />
          ) : null}
          <Text style={styles.overlayTitle}>
            {scannedValue ? 'Patient Wristband Scanned' : 'Scan Patient Wristband'}
          </Text>
          <Text style={styles.overlaySubtitle}>
            {scannedValue
              ? `Bio-Telemetry Node linked: ${scannedValue}`
              : 'Align the QR code within the frame to pull up patient vitals.'}
          </Text>

          {scannedValue ? (
            <TouchableOpacity style={styles.button} onPress={() => setScannedValue(null)}>
              <Text style={styles.buttonText}>Scan Another</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  scanGuide: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  corner: {
    width: '75%',
    aspectRatio: 1,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.85)',
    borderStyle: 'dashed',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 24,
    paddingBottom: 48,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  overlayIcon: {
    marginBottom: 8,
  },
  overlayTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
  overlaySubtitle: {
    fontSize: 13,
    color: '#E1E5EA',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 19,
  },
  permissionText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 21,
  },
  button: {
    marginTop: 28,
    backgroundColor: '#1878C9',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    textTransform: 'uppercase',
  },
});
