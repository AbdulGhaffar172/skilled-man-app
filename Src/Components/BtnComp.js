import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import color from '../Assets/colors/colors';
import { configureLayoutAnimations } from 'react-native-reanimated/lib/typescript/reanimated2/core';
const BotonComp = props => {

  const buttonStyle = [
    styles.loginBtn,
    { ...props.BtnStyle },
    !props.isValid
      ? { backgroundColor: 'grey' } // Set color to red if isValid is false
      : { backgroundColor: color.defalt }, // Set default color if isValid is true
  ];

  return (
    <TouchableOpacity
      style={[styles.loginBtn, {...props.BtnStyle}]}
      // style={buttonStyle}
      onPress={props.onPressFunc}
      // disabled={!props.isValid} // Disable button if isValid is false
      >
      <Text style={[styles.btnText, {...props.btnTextStyle}]}>
        {props.btnText}
      </Text>
    </TouchableOpacity>
  );
};

export default BotonComp;
const styles = StyleSheet.create({
  loginBtn: {
    borderRadius: 8,
    backgroundColor: color.defalt,
    width: '80%',
    marginTop: 20,
    alignSelf: 'center',
    paddingVertical: 13,
    elevation: 1,
    borderWidth: 2,
    borderColor: color.defalt,
  },
  btnText: {
    color: color.wite,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
});
