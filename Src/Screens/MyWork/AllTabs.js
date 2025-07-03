  import React from 'react';
  import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
  import ComplteTab from './CompleteTab';
  import OngoingTabs from './OngoingTab';
  import AlTabs from './AllTab';
  import color from '../../Assets/colors/colors';
  import { yellow100 } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';

  // const Complete = () => <CompleteTab />;
  // const Ongoing = () => <OngoingTab />;
  // const All = () => <AllTab />;

  const Tab = createMaterialTopTabNavigator();


  const MyWrkTab = (props) => {
    const Complete = () => <ComplteTab {...props} />;
    const Ongoing = () => <OngoingTabs  {...props} />;
    const All = () => <AlTabs  {...props} />;
    //console.log(props.value, 'on my work tabs')
    return (
      <Tab.Navigator
        style={{ minHeight: 1000 }}

        screenOptions={{
          tabBarActiveTintColor: color.ylow, // Change this to your desired active tab color (yellow)
          tabBarInactiveTintColor: color.defalt,
          activeBackgroundColor: color.bdyClr,
          activeTintColor: color.ylow,

          tabBarLabelStyle: ({ focused }) => ({
            fontSize: 20,
            textTransform: focused ? 'lowercase' : 'capitalize',
            fontWeight: 'bold',
            color: focused ? color.ylow : color.defalt,
          }),
          tabBarStyle: {
            backgroundColor: color.bdyClr,
            elevation: 0,
            alignSelft: 'center',
            marginTop: 40,
          },


          tabBarIndicatorStyle: {
            height: 3,
            backgroundColor: color.ylow,
          },

        }}

      >
        <Tab.Screen
          name="Complete"
          component={Complete}
          options={{
            header: () => null,
            title: 'Complete',
            headerTitleStyle: {
              color: color.Gren,
              fontSize: 30,
              textTransform: 'lowercase',
            },
            // headerTintColor: color.Green,
          }}
        />
        <Tab.Screen
          name="Ongoing"
          component={Ongoing}
          options={{
            header: () => null,
            title: 'Ongoing',
            headerTitleStyle: {
              color: color.btnClr,
              fontSize: 30,
              textTransform: 'lowercase',
            },
            // headerTintColor: color.Green,
          }}
        />
        <Tab.Screen
          name="AllTab"
          component={All}
          options={{
            header: () => null,
            title: 'All',
            headerTitleStyle: {
              color: color.btnClr,
              fontSize: 30,
              textTransform: 'lowercase',
            },
            // headerTintColor: color.Green,
          }}
        />
      </Tab.Navigator>
    );
  };

  export default MyWrkTab;