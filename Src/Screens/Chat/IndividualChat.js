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
import { v4 as uuidv4 } from 'uuid';
const NewMessage = ({userId, providerId, onChatUpdate, routeParams}) => {
  const [messages, setMessages] = useState([]);
  const [imageData, setImageData] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [conversationId, setConversationId] = useState('');

  useEffect(() => {
  if (!userId || !providerId) return;

  const newConversationId = [userId, providerId].sort().join('_');
  setConversationId(newConversationId);

  const unsubscribe = firestore()
    .collection('chats')
    .doc(newConversationId)
    .collection('messages')
    .orderBy('createdAt', 'desc')
    .onSnapshot(
      snapshot => {
       const allMessages = snapshot.docs.map(doc => {
  const data = doc.data();
  return {
    _id: doc.id,
    ...data,
    createdAt: data.createdAt?.toDate() || new Date(),
    user: data.user || { _id: data.senderId }, // ✅ Add this
  };
});

        setMessages(allMessages);
      },
      error => {
        console.error('Firestore onSnapshot error:', error);
      },
    );

  return () => unsubscribe();
}, [userId, providerId]);


const onSend = async (messages = []) => {
  const rawMsg = messages[0];
  const msgId = uuidv4();

  if (!userId || !providerId) {
    console.warn('❌ Missing userId or providerId');
    return;
  }

  try {
    const chatDocRef = firestore().collection('chats').doc(conversationId);

    // ✅ Create or merge chat participants
    await chatDocRef.set({ participants: [userId, providerId] }, { merge: true });

    let imageUrl = '';
    if (rawMsg.image) {
      const reference = storage().ref(`chat_images/${Date.now()}.jpg`);
      await reference.putFile(rawMsg.image);
      imageUrl = await reference.getDownloadURL();
    }

    const messageToSend = {
      _id: msgId,
      text: rawMsg.text || '',
      senderId: userId,
      receiverId: providerId,
      image: imageUrl,
      createdAt: firestore.FieldValue.serverTimestamp(),
      user: { _id: userId },
    };

    // ✅ Save message to Firestore
    await chatDocRef.collection('messages').add(messageToSend);

    // ✅ Call PHP backend for syncing
    const formdata = new FormData();
    formdata.append('own_id', userId); // Make sure this is global.UserId or correct ID

    const response = await fetch('https://theskilledman.com/api/firebase/chat.php', {
      method: 'POST',
      body: formdata,
    });

    const result = await response.json();
    console.log('✅ Backend chat.php response:', JSON.stringify(result, null, 2));

    if (result?.chat?.chat?.length > 0) {
      const latest = result.chat.chat[0];
      console.log(`💬 Last Chat: ${latest.name}: ${latest.message}`);
    } else {
      console.log('ℹ️ No recent chats found from backend.');
    }

  } catch (error) {
    console.error('❌ Error sending message or syncing to backend:', error);
  }
};

  const openCamera = async () => {
    const result = await launchCamera({mediaType: 'photo'});
    if (!result.didCancel && result.assets?.length > 0) {
      setImageData(result);
      uploadImage(result);
    }
  };

  const uploadImage = async imageData => {
    try {
      const asset = imageData.assets[0];
      const filename = `chat_images/${Date.now()}_${asset.fileName || 'image.jpg'}`;
      const reference = storage().ref(filename);
      const blob = await fetch(asset.uri).then(res => res.blob());

      await reference.put(blob);
      const url = await reference.getDownloadURL();
      setImageUrl(url);
    } catch (err) {
      console.error('Image upload failed:', err);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <GiftedChat
        alwaysShowSend
        messages={messages}
        onSend={onSend}
        user={{_id: userId}}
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
            <Send {...props}>
              <Icons.FontAwesome
                name="send"
                size={20}
                color={color.wite}
                style={{
                  marginLeft: 7,
                  marginRight: 13,
                  backgroundColor: color.defalt,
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

  const userId = global.id?.toString();
  const peerId = currentprovider?.id?.toString();

  console.log('🔥 Using global ID as userId:', userId);
  console.log('👤 Peer (provider/user) ID:', peerId);

  const [isModalVisible, setModalVisible] = useState(false);
  const focus = useIsFocused();
  const [P_Data, setP_Data] = useState([]);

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
      if (result?.add_skills) {
        setP_Data(result.add_skills);
      } else if (result?.error) {
        console.log(result.error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, [focus]);

 const handlechat = async () => {
  const formdata = new FormData();
  formdata.append('own_id', global.id); // Use your correct user ID

  try {
    const response = await fetch('https://theskilledman.com/api/firebase/chat.php', {
      method: 'POST',
      body: formdata,
    });

    const result = await response.json();
    console.log('✅ chat.php result:', JSON.stringify(result, null, 2));

    if (result?.chat?.chat?.length > 0) {
      const lastChat = result.chat.chat[0];
      console.log(`💬 Last Chat from ${lastChat.name}: ${lastChat.message}`);
    } else {
      console.log('ℹ️ No chat messages found.');
    }
  } catch (error) {
    console.error('❌ Error fetching chat:', error);
  }
};


  return (
    <>
      <ChatUsrHeader
        recieverdata={currentprovider}
        onPress={() => navigation.goBack()}
        titleText="Ahmad"
        backIcon="arrow-left"
        dollarIcon="file-invoice-dollar"
        phoneIcon="phone"
        searchIcon="ellipsis-v"
        onShowModal={toggleModal}
        navigation={navigation}
        onProfilePress={() => {
          if (global.role === '1') {
            navigation.navigate('ExpertDetail', { item: P_Data[0] });
          } else {
            toggleModal();
          }
        }}
      />
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        {(userId && peerId) ? (
          <NewMessage
            userId={userId?.toString()}
            providerId={peerId?.toString()}
            onChatUpdate={handlechat}
            // routeParams={route.params}
          />
        ) : (
          <Text style={{ textAlign: 'center', marginTop: 30, color:color.defalt }}>
            Missing user information. Please log in again.
          </Text>
        )}
      </View>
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
