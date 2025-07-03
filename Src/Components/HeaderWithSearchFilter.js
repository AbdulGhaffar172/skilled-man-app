import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import { React, useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import color from '../Assets/colors/colors';
import { Image } from 'native-base';
import OpningCrd from './OpeningCard';
import SarchInpt from './SearchInput';
import InputSarchFiltr from './InputSearchFilter';
import { useIsFocused } from '@react-navigation/native';
import { Icons } from './Icons';
import { BASIC_URL } from '../Screens/Signin/Signin';
const HeaderWSarchFiltr = props => {
  const focus = useIsFocused();
  const [profileData, setprofileData] = useState(null);
  const [name, setName] = useState(null);
  const [profileimg, setprofileimg] = useState(null)
  useEffect(() => {
    if (profileData) {
      setName(profileData.name);
      setprofileimg(profileData.profile)
    }
  }, [profileData, focus]);

  //console.log(props);
  useEffect(() => {
    GettProfilData();
  }, [global.id, focus]);
  const GettProfilData = async () => {
    try {
      var myHeaders = new Headers();
      myHeaders.append("Cookie", "PHPSESSID=nehf3e2dgdauiaooraluprccv7");

      var formdata = new FormData();
      formdata.append("id", global.id);

      var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow'
      };

      // fetch("https://fisdemoprojects.com/skilledman/api/user/get_profile.php", requestOptions)
      fetch(`${BASIC_URL}user/get_profile.php`, requestOptions)

        .then(response => response.json())
        .then(result => {
          console.log(result,'result')

          if (result) {
            setprofileData(result)
          }
        })
        .catch(error => console.log('error', error));
    } catch (error) {
      Alert.alert(error)
    }
  }

  return (
    <View style={styles.containerStyle}>
      <View style={styles.topCont}>
        <TouchableOpacity onPress={props.onPress} style={styles.menuStyle}>
          <Icon name="menu" size={35} color={color.wite} />
        </TouchableOpacity>
        <View style={styles.rightCont}>
          <TouchableOpacity
            onPress={props.onPressNotifiction}
            style={styles.menuStyle}>
            <Icons.MaterialCommunityIcons
              name={props.bellIcon}
              size={30}
              color={color.wite}
              style={styles.bellStyle}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={props.onPressProfile}>
            {(profileimg && profileimg.profile !== null) ?
              <Image
                // source={{ uri: `https://fisdemoprojects.com/skilledman/api/uploads/${profileData?.profile}` }}
                source={{ uri: `${BASIC_URL}uploads/${profileData?.profile}` }}

                resizeMode="cover"
                style={styles.imgStyle}
              //alt="user"
              />
              :
              <Image
                source={require('../Assets/Images/user.jpg')}
                resizeMode="cover"
                style={styles.imgStyle}
                alt="user"
              />
            }

          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.userStyle}>{props.titleText}</Text>
      <View style={styles.searchStyle}>
        <InputSarchFiltr
          onChangeText={props.onChangeText}
          value={props.value}
          toggleModal={props.toggleModal}
          screen={props.screen}
        />
      </View>
    </View>
  );
};

export default HeaderWSarchFiltr;

const styles = StyleSheet.create({
  OpeningBalanceCard: {
    position: 'absolute',
    top: '100%',
    alignSelf: 'center',
  },
  topCont: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  containerStyle: {
    backgroundColor: color.defalt,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    paddingBottom: 20,
  },
  linearGradientStyle: {
    elevation: 0,
    paddingHorizontal: 12,
    borderRadius: 10,
    paddingVertical: 10,
  },

  rightCont: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '40%',
    justifyContent: 'flex-end',
  },
  notIcon: {
    marginLeft: 5,
  },

  imgStyle: {
    height: 50,
    width: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: color.wite,
  },
  userStyle: {
    fontSize: 17,
    fontWeight: '800',
    color: color.wite,
    marginBottom: 20,
  },
  searchStyle: {
    position: 'absolute',
    bottom: -25,
    alignSelf: 'center',
    width: '100%',
    elevation: 1,
  },
  bellStyle: {
    marginRight: 10,
  },
});