import {Picker} from '@react-native-picker/picker';
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ToastAndroid,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
} from 'react-native';
import color from '../../Assets/colors/colors';
import CstmHeader from '../../Components/CustomHeader';
import Icon, {Icons} from '../../Components/Icons';
import {useNavigation} from '@react-navigation/native';

import {launchImageLibrary} from 'react-native-image-picker';
import InputWIcon from '../../Components/InputWithIcon';
import BotonComp from '../../Components/BtnComp';
import InputEdtProfil from '../../Components/InputEditProfile';
import DocumentPicker from 'react-native-document-picker';
import {Alert} from 'native-base';
import Toast from 'react-native-simple-toast';
import { BASIC_URL } from '../Signin/Signin';
const EdtProfilScren = props => {
  const navigation = useNavigation();
  const [profileData, setprofileData] = useState(null);
  //console.log(profileData,'profiel')
  const [phone, setPhone] = useState(null);
  const [address, setAddress] = useState(null);
  const [email, setemail] = useState(null);
  const [name, setName] = useState(null);
  const [experience, setExperience] = useState(null);
  const [image, setImage] = useState('');
  const [profileimg, setprofileimg] = useState(null);
  const [certficate, setCertficate] = React.useState();
  const [Guarantor, setGuarantor] = React.useState();
  const [Evidence, setEvidence] = React.useState();
  const [load, setLoad] = React.useState(false);

  useEffect(() => {
    if (profileData) {
      setPhone(profileData.phone_number);
      setAddress(profileData.address);
      setemail(profileData.email);
      setName(profileData.name);
      setExperience(profileData.working_experience);
      setprofileimg(profileData.profile);
      // console.log(profileData.profile, '1234')
    }
  }, [profileData]);
  // pick profile image
  const onGallery = async () => {
    const options = {
      title: 'Select Image',
      type: 'library',
      options: {
        maxHeight: 200,
        maxWidth: 200,
        selectionLimit: 1,
        mediaType: 'photo',
        includeBase64: false,
      },
    };
    const result = await launchImageLibrary(options);
    console.log(result);

    if (result.didCancel) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('You cancel the Gallery', ToastAndroid.SHORT);
      } else {
        alert('You cancel the Gallery');
      }
    } else if (result.error) {
      console.log('ImagePicker Error: ', response.error);
    } else if (result.customButton) {
      console.log('User tapped custom button: ', response.customButton);
    } else {
      setImage(result.assets[0], 'gallery');
    }
  };

  console.log("experience",experience)
  //pick pdf file
  const handleFilePick = async value => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });
      console.log('image picker result', result[0]);
      console.log('placeholdervalue', value);
      if (value === 'Guarantor') {
        setGuarantor(result[0]);
      }
      if (value == 'Evidence') {
        setEvidence(result[0]);
      }
      if (value == 'Certificate') {
        setCertficate(result[0]);
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        // User canceled the document picker
      } else {
        console.log('error occur on document picking', error);
        throw error; // Throw the correct error
      }
    }
  };

  const UpdateProfile = async () => {
    try {
      setLoad(true);
      var myHeaders = new Headers();
      myHeaders.append('Cookie', 'PHPSESSID=hegqceptc45e26k91tjptfbolg');
      var formdata = new FormData();
      formdata.append('id', global.id);
      formdata.append('name', name);
      formdata.append('email', email);
      formdata.append('phone_number', phone);
      formdata.append('address', address);
      formdata.append('working_experience', experience);
      {
        image
          ? formdata.append('profile', {
              uri: image.uri,
              name: image.fileName,
              type: image.type,
            })
          : null;
      }
      formdata.append('certificates', certficate);
      formdata.append('job_references', Evidence);
      formdata.append('gurantor', Guarantor);

      var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };

      // const apiurl ='https://fisdemoprojects.com/skilledman/api/provider_profile.php';
      const apiurl =`${BASIC_URL}provider_profile.php`;


      const response = await fetch(apiurl, requestOptions);
      const result = await response.json();
      if (result) {
        setLoad(false);
        global.address = result.address;
        global.name = result.name;
        global.phone_number = result.phone_number;
        Toast.show('Profile Updated..');
        navigation.navigate('DashBoard');
      }
    } catch (error) {
      setLoad(false);
      console.log(error);
    }
  };
  useEffect(() => {
    GetProfileData();
  }, [global.id]);
  const GetProfileData = async () => {
    try {
      var myHeaders = new Headers();
      myHeaders.append('Cookie', 'PHPSESSID=nehf3e2dgdauiaooraluprccv7');

      var formdata = new FormData();
      formdata.append('id', global.id);

      var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };

      // fetch(
      //   'https://fisdemoprojects.com/skilledman/api/user/get_profile.php',
      //   requestOptions,
      // )
      fetch(
        `${BASIC_URL}user/get_profile.php`,
        requestOptions,
      )

        .then(response => response.json())
        .then(result => {
          console.log(result);

          if (result) {
            setprofileData(result);
          }
        })
        .catch(error => console.log('error', error));
    } catch (error) {
      Alert.alert(error);
    }
  };

  return (
    <View style={{flex: 1}}>
      <CstmHeader
        title="Edit Profile"
        onPressBack={() => {
          props.navigation.goBack();
        }}
      />
      <ScrollView>
        <View style={{padding: 20}}>
          <View style={{alignItems: 'center', marginBottom: 15}}>
            {image ? (
              <Image
                source={{uri: image.uri}}
                style={{
                  width: 100,
                  height: 100,
                  alignSelf: 'center',
                  marginVertical: 20,
                  borderRadius: 50,
                  borderWidth: 4,
                  borderColor: color.defalt,
                }}
              />
            ) : profileimg && profileimg.profile !== null ? (
              <Image
                source={{
                  // uri: `https://fisdemoprojects.com/skilledman/api/uploads/${profileData?.profile}`,
                  uri: `${BASIC_URL}uploads/${profileData?.profile}`,

                }}
                style={{
                  width: 100,
                  height: 100,
                  alignSelf: 'center',
                  marginVertical: 20,
                  borderRadius: 50,
                  borderWidth: 4,
                  borderColor: color.defalt,
                }}
              />
            ) : (
              <Image
                source={require('../../Assets/Images/user.jpg')}
                style={{
                  width: 100,
                  height: 100,
                  alignSelf: 'center',
                  marginVertical: 20,
                  borderRadius: 50,
                  borderWidth: 4,
                  borderColor: color.defalt,
                }}
              />
            )}

            <TouchableOpacity
              onPress={onGallery}
              style={{
                position: 'absolute',
                bottom: 15,
                backgroundColor: color.drkGry,
                borderRadius: 50,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 8,
                right: '35%',
              }}>
              <Icons.FontAwesome name="camera" color={color.wite} size={20} />
            </TouchableOpacity>
          </View>
          <InputEdtProfil
            style={{color: color.gry}}
            value={name}
            placeholder="Name"
            placeholderTextColor={color.gry}
            onChangeText={val => setName(val)}
            icon="user"
          />
          <InputEdtProfil
            style={{color: color.gry}}
            // value={address}
            value={address}
            placeholder="Address"
            placeholderTextColor={color.gry}
            onChangeText={val => setAddress(val)}
            icon="map-pin"
          />
          <InputEdtProfil
            style={{color: color.gry}}
            value={email}
            placeholder="Email"
            placeholderTextColor={color.gry}
            icon="mail"
          />
          <InputEdtProfil
            style={{color: color.gry}}
            value={phone}
            placeholder="Phone Number"
            placeholderTextColor={color.gry}
            onChangeText={val => setPhone(val)}
            icon="phone"
          />
          <InputEdtProfil
            style={{color: color.gry}}
            value={experience}
            placeholder="Experience"
            placeholderTextColor={color.gry}
            onChangeText={val => setExperience(val)}
            icon="star"
          />
          <View style={styles.certContainer}>
            <TouchableOpacity onPress={() => handleFilePick('Certificate')}>
              <Icons.FontAwesome5
                name="file-upload"
                size={35}
                color={color.defalt}
                style={styles.iconCont}
              />
              <Text style={[styles.certiStyle, {color: 'black'}]}>
                {certficate ? certficate?.name : 'Certificate'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleFilePick('Evidence')}>
              <Icons.FontAwesome5
                name="file-upload"
                size={35}
                color={color.defalt}
                style={styles.iconCont}
              />
              <Text style={[styles.certiStyle, {color: 'black'}]}>
                {Evidence ? Evidence?.name : 'Evidence'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleFilePick('Guarantor')}>
              <Icons.FontAwesome5
                name="file-upload"
                size={35}
                color={color.defalt}
                style={styles.iconCont}
              />
              <Text style={[styles.certiStyle, {color: 'black'}]}>
                {Guarantor ? Guarantor?.name : 'Guarantor'}
              </Text>
            </TouchableOpacity>
          </View>
          <BotonComp
            BtnStyle={styles.BtnStyle}
            onPressFunc={() => UpdateProfile()}
            btnText={
              load ? <ActivityIndicator size={28} color="#f8f8ff" /> : 'Save changes'
            }
          />
        </View>
        <TouchableOpacity
          style={styles.addSkill}
          onPress={() => navigation.navigate('AddSkill')}>
          <Icons.FontAwesome
            name="plus-square"
            size={35}
            color={color.defalt}
            style={styles.plusCont}
          />
          <Text style={styles.addMore}>Add More Skill</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  Register_Text: {
    marginTop: 20,
    color: color.wite,
    fontWeight: 'bold',
    fontSize: 16,
  },
  loginBtn: {
    borderRadius: 5,
    backgroundColor: color.drkgren,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    width: '70%',
    paddingVertical: 12,
    marginTop: 35,
  },
  btnText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '800',
  },
  BtnStyle: {
    width: '100%',
    elevation: 1,
  },
  certContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    paddingVertical: 10,
  },
  iconCont: {
    alignSelf: 'center',
    alignContent: 'center',
    textAlign: 'center',
  },
  certiStyle: {
    fontWeight: '600',
  },
  addSkill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom:"6%",
  },
  plusCont: {
    color: color.defalt,
    marginRight: 5,
  },
  addMore: {
    fontWeight: '700',
    color: color.defalt,
    fontSize: 15,
  },
});

export default EdtProfilScren;
