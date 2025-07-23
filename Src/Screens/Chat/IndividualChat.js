import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import color from '../../Assets/colors/colors';
import Icon, {Icons} from '../../Components/Icons';
import ChatUsrHeader from '../../Components/ChatUserHeader';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import {Modal} from 'react-native-paper';
import firestore from '@react-native-firebase/firestore';
import {
  Bubble,
  Composer,
  GiftedChat,
  InputToolbar,
  Send,
} from 'react-native-gifted-chat';
import Toast from 'react-native-simple-toast';
import {launchCamera} from 'react-native-image-picker';
import storage from '@react-native-firebase/storage';
import {BASIC_URL} from '../Signin/Signin';
import auth from '@react-native-firebase/auth';

const NewMessage = ({userId, providerId, onChatUpdate}) => {
  const firebaseUserId = auth().currentUser?.uid;
  const [messages, setMessages] = useState([]);
  const [imageData, setImageData] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [conversationId, setConversationId] = useState('');

  useEffect(() => {
    const newConversationId = [userId, providerId].sort().join('_');
    setConversationId(newConversationId);

    if (!newConversationId || !firebaseUserId) return;

    const unsubscribe = firestore()
      .collection('chats')
      .doc(newConversationId)
      .collection('messages')
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        snapshot => {
          const allMessages = snapshot.docs.map(doc => ({
            _id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
          }));
          setMessages(allMessages);
        },
        error => {
          console.error('Error in onSnapshot:', error);
        },
      );

    return () => unsubscribe();
  }, [userId, providerId, firebaseUserId]);

 const onSend = async messageArray => {
  if (!firebaseUserId || !conversationId) return;

  const rawMsg = messageArray[0];

  const myMsg = {
    _id: rawMsg._id || Date.now().toString(),
    text: rawMsg.text || '',
    createdAt: new Date(),
    user: {_id: userId},
    senderId: firebaseUserId,
    receiverId: providerId,
    image: imageUrl || '',
  };

  setMessages(previousMessages => GiftedChat.append(previousMessages, [myMsg]));

  try {
    await firestore()
      .collection('chats')
      .doc(conversationId)
      .collection('messages')
      .add({
        ...myMsg,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
    onChatUpdate();
  } catch (error) {
    console.error('Error sending message:', error);
  }

  setImageUrl('');
  setImageData(null);
};


  const openCamera = async () => {
    const result = await launchCamera({mediaType: 'photo'});
    if (!result.didCancel && result.assets?.length > 0) {
      setImageData(result);
      uploadImage(result);
    }
  };

  const uploadImage = async imageData => {
    if (imageData?.assets?.length > 0) {
      const asset = imageData.assets[0];
      const blob = await fetch(asset.uri).then(res => res.blob());
      const filename = `chat_images/${Date.now()}_${asset.fileName || 'image.jpg'}`;
      const reference = storage().ref(filename);
      try {
        await reference.put(blob);
        const url = await reference.getDownloadURL();
        setImageUrl(url);
      } catch (error) {
        console.error('Error uploading image:', error);
      }
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <GiftedChat
        alwaysShowSend
        messages={messages}
        onSend={onSend}
        user={{_id: userId}}
        extraData={messages}
        renderSend={props => (
          <View style={{flexDirection: 'row', alignItems: 'center', height: 60}}>
            {imageUrl && (
              <TouchableOpacity onPress={() => setImageUrl('')}>
                <Icons.AntDesign name="picture" size={30} color={color.defalt} />
              </TouchableOpacity>
            )}
            <TouchableOpacity style={{marginRight: 20}} onPress={openCamera}>
              <Icons.AntDesign name="camera" size={30} color={color.defalt} />
            </TouchableOpacity>
            <Send {...props} containerStyle={{justifyContent: 'center'}}>
              <Icons.FontAwesome
                name="send"
                size={20}
                color={color.litGry}
                style={{
                  marginLeft: 7,
                  marginRight: 13,
                  backgroundColor: color.defalt,
                  color: color.wite,
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                  borderRadius: 6,
                  marginBottom: 5,
                }}
              />
            </Send>
          </View>
        )}
        renderInputToolbar={props => (
          <InputToolbar
            {...props}
            containerStyle={{borderRadius: 15, backgroundColor: '#e4e4e4'}}
          />
        )}
        renderComposer={props => (
          <Composer
            {...props}
            textInputStyle={{color: 'black', paddingHorizontal: 10}}
          />
        )}
        renderBubble={props => (
          <Bubble
            {...props}
            wrapperStyle={{
              right: {backgroundColor: color.defalt},
            }}
          />
        )}
      />
    </View>
  );
};

const IndvidualCht = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const currentprovider = route.params?.currentuser;
  global.providerid = currentprovider.id;
  const [isModalVisible, setModalVisible] = useState(false);
  const focus = useIsFocused();
  const [P_Data, setP_Data] = useState([]);
  const userId = global.id;

  const toggleModal = () => setModalVisible(!isModalVisible);

  const getData = async () => {
    try {
      const formdata = new FormData();
      formdata.append('provider_id', currentprovider?.id);
      const response = await fetch(`${BASIC_URL}user/get_providers_detail.php`, {
        method: 'POST',
        body: formdata,
      });
      const result = await response.json();
      if (result && result.add_skills) {
        setP_Data(result.add_skills);
      } else if (result && result.error) {
        console.log(result.error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, [focus]);

  const handlechat = () => {
    const formdata = new FormData();
    formdata.append('own_id', global.id);
    fetch('https://theskilledman.com/api/firebase/chat.php', {
      method: 'POST',
      body: formdata,
    })
      .then(response => response.text())
      .then(result => console.log('chat result:', result))
      .catch(error => console.error(error));
  };

  return (
    <>
      <ChatUsrHeader
        recieverdata={currentprovider}
        onPress={() => navigation.goBack()}
        backIcon="arrow-left"
        titleText="Ahmad"
        dollarIcon="file-invoice-dollar"
        phoneIcon="phone"
        searchIcon="ellipsis-v"
        onShowModal={toggleModal}
        navigation={navigation}
        onProfilePress={() => {
          if (global.role === '1') {
            navigation.navigate('ExpertDetail', {item: P_Data[0]});
          } else {
            toggleModal();
          }
        }}
      />
      <View style={{flex: 1, height: '100%', backgroundColor: 'white'}}>
        <NewMessage userId={userId} providerId={currentprovider.id} onChatUpdate={handlechat} />
      </View>
      <Modal visible={isModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={toggleModal}>
                <Icons.FontAwesome5 name="times" color={color.wite} size={20} style={styles.closeStyle} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={toggleModal}
              style={{
                backgroundColor: '#965c00',
                width: 50,
                height: 30,
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: '80%',
                borderRadius: 20,
              }}>
              <Text style={{color: 'white'}}>X</Text>
            </TouchableOpacity>
            <View style={styles.successmodalBody}>
              <Image
                source={{uri: `${BASIC_URL}uploads//${currentprovider.image}`}}
                style={[styles.imagemodal, styles.recImg]}
              />
            </View>
            <View style={styles.btnContainer} />
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    alignItems: 'flex-end',
  },
  closeStyle: {
    padding: 5,
  },
  successmodalBody: {
    alignItems: 'center',
    marginTop: 10,
  },
  imagemodal: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  recImg: {
    resizeMode: 'cover',
  },
  btnContainer: {
    marginTop: 20,
  },
});

export default IndvidualCht;
