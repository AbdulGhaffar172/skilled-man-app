import React, {useEffect, useState, useRef} from 'react';
import MapView from 'react-native-maps';
import {
  View,
  TouchableOpacity,
  PermissionsAndroid,
  Text,
  Platform,
  Alert,
  Modal,
  Button,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import {Marker} from 'react-native-svg';
import {useNavigation} from '@react-navigation/native'; // Import useNavigation

const Mapltln = () => {
  const [mlat, setmlat] = useState(0); // Default latitude (Islamabad)
  const [mlong, setmlong] = useState(0); // Default longitude (Islamabad)
  const [initialLoad, setInitialLoad] = useState(true);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const navigation = useNavigation(); // Initialize navigation

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    // ... (rest of your requestLocationPermission function remains the same)
  };

  global.lat = mlat;
  console.log('mlat (global)', global.lat);
  global.long = mlong;
  console.log('mlong (global)', global.long);

  const getCurrentLocation = (isInitial = false) => {
    Geolocation.getCurrentPosition(
      position => {
        console.log('Position:', position);
        setmlat(position.coords.latitude);
        setmlong(position.coords.longitude);
        if (isInitial) {
          setInitialLoad(false); // Mark initial load as complete
        }
      },
      error => {
        console.log('Error getting location:', error.code, error.message);
        if (error.code === 2) {
          Alert.alert(
            'Location Services Disabled',
            'Please enable location services in your device settings to allow the app to determine your current location.',
          );
        } else if (error.code === 3) {
          // Location request timed out, show the modal
          setLocationModalVisible(true);
        } else {
          // Handle other types of errors
          Alert.alert(
            'Location Error',
            'Failed to get current location. Please try again later.',
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000, // Increased timeout
        maximumAge: 0,
      },
    );
  };

  const handleOpenLocationSettings = () => {
    setLocationModalVisible(false);
    Alert.alert(
      'Open Settings',
      'Unfortunately, this app cannot directly open your location settings. Please open them manually.',
    );
    // navigation.navigate('YourLocationSettingsScreen'); // Placeholder
  };

  return (
    <View style={{flex: 1}}>
     <MapView
        style={{width: '100%', height: '100%'}}
        initialRegion={initialLoad ? {
          latitude: mlat, // Initial latitude (Islamabad)
          longitude: mlat, // Initial longitude (Islamabad)
          latitudeDelta: 0.0544443541,
          longitudeDelta: 0.03454355341,
        } : {
          latitude: mlat,
          longitude: mlong,
          latitudeDelta: 0.0544443541,
          longitudeDelta: 0.03454355341,
        }}
        region={!initialLoad ? { // Update region dynamically after initial load
          latitude: mlat,
          longitude: mlong,
          latitudeDelta: 0.0544443541,
          longitudeDelta: 0.03454355341,
        } : undefined}
        zoomEnabled={true}
        zoomControlEnabled={true}
        showsUserLocation={true}
      >
        <Marker coordinate={{latitude: mlat, longitude: mlong}} />
      </MapView>

      <TouchableOpacity
        onPress={() => {
          getCurrentLocation();
        }}
        style={styles.getLocationButton}
      >
        <Text style={{color: 'white'}}>
          Get Current Location
          </Text>
      </TouchableOpacity>

      {/* <Modal
        visible={locationModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => {
          setLocationModalVisible(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Location Timeout</Text>
            <Text style={styles.modalText}>
              The app is taking longer than expected to determine your current
              location. Please ensure that location services are enabled on your
              device and that you have a clear view of the sky if possible. Tap "OK"
              to try again.
            </Text>
            <View style={styles.modalButtons}>
              <Button title="OK" onPress={handleOpenLocationSettings} />
              <Button
                title="Cancel"
                onPress={() => setLocationModalVisible(false)}
                color="gray"
              />
            </View>
          </View>
        </View>
      </Modal> */}
    </View>
  );
};

const styles = {
  getLocationButton: {
    width: '60%',
    height: 50,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 20,
    backgroundColor: 'orange',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
};

export default Mapltln;