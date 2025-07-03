import * as React from 'react';
import {Text, View, Dimensions, StyleSheet, Image} from 'react-native';
import color from '../../Assets/colors/colors';
import {ScrollView} from 'native-base';
import CstmHeader from '../../Components/CustomHeader';

const PrivcyPlcy = (props, {route, navigation}) => {
  return (
    <>
      <CstmHeader
        title="Terms & Conditions and Privacy Policy"
        onPressBack={() => {
          props.navigation.goBack();
        }}
      />
     <ScrollView style={styles.containerStyle}>
  <View style={styles.headCont}>
    {/* <Text style={styles.mainTitle}>SKILLEDMAN.COM - Terms and Conditions and Privacy Policy</Text> */}
    {/* <View style={styles.separatorLine} /> */}
    <Text style={styles.lastUpdated}>Last Updated: April 22, 2025</Text>

    <Text style={styles.sectionTitle}>Terms and Conditions</Text>

    <Text style={styles.subTitle}>1. Use of the Platform</Text>
    <Text style={styles.bodyText}>
      SKILLEDMAN.COM provides a digital platform for connecting skilled service providers (“Providers”) with service users (“Users”). Users must be at least 18 years old and provide accurate personal information when registering. Providers must supply valid documentation including certifications, guarantor references, and verifiable contact details.
    </Text>

    <Text style={styles.subTitle}>2. Registration and Verification</Text>
    <Text style={styles.bodyText}>
      All Providers are subject to verification of credentials, work experience, and identity. Users agree to provide accurate service location details and be available at the appointed time.
    </Text>

    <Text style={styles.subTitle}>3. Payments</Text>
    <Text style={styles.bodyText}>
      Users agree to pay service charges via the provided payment gateway. SKILLEDMAN.COM will deduct a service fee and remit the balance to Providers’ registered bank accounts. All payment transactions are handled securely via our payment processor.
    </Text>

    <Text style={styles.subTitle}>4. Service Responsibility</Text>
    <Text style={styles.bodyText}>
      SKILLEDMAN.COM acts as a facilitator and is not responsible for the quality or outcome of services rendered. Disputes between Users and Providers must be resolved amicably; however, SKILLEDMAN.COM may assist in mediation.
    </Text>

    <Text style={styles.subTitle}>5. Alerts and Notifications</Text>
    <Text style={styles.bodyText}>
      Users and Providers agree to receive service notifications via SMS and email. It is the responsibility of both parties to keep contact information up to date.
    </Text>

    <Text style={styles.subTitle}>6. Termination</Text>
    <Text style={styles.bodyText}>
      SKILLEDMAN.COM reserves the right to suspend or terminate any account for violations of these terms.
    </Text>

    <Text style={styles.subTitle}>7. Liability</Text>
    <Text style={styles.bodyText}>
      SKILLEDMAN.COM shall not be liable for any indirect, incidental, or consequential damages arising from service use.
    </Text>

    <Text style={styles.subTitle}>8. Changes</Text>
    <Text style={styles.bodyText}>
      These Terms may be updated from time to time. Continued use of the platform indicates acceptance of any revised terms.
    </Text>

    <Text style={styles.sectionTitle}>Privacy Policy</Text>

    <Text style={styles.subTitle}>1. Information Collected</Text>
    <Text style={styles.bodyText}>
      For Providers: Name, business details, location, contact information, certifications, experience, guarantor details, bank information, and tax ID. For Users: Name, contact details, service request information, and location where the service is required.
    </Text>

    <Text style={styles.subTitle}>2. Use of Information</Text>
    <Text style={styles.bodyText}>
      To match Users with suitable Providers. To process payments and maintain records. To send alerts and notifications related to the services requested or provided.
    </Text>

    <Text style={styles.subTitle}>3. Data Sharing</Text>
    <Text style={styles.bodyText}>
      Personal data is shared only as needed to facilitate services (e.g., showing provider details to users and vice versa). We do not sell or rent personal data to third parties.
    </Text>

    <Text style={styles.subTitle}>4. Security</Text>
    <Text style={styles.bodyText}>
      We implement appropriate technical and organizational measures to protect your data. All payment data is processed securely by our payment partners.
    </Text>

    <Text style={styles.subTitle}>5. Your Rights</Text>
    <Text style={styles.bodyText}>
      You have the right to access, update, or delete your personal data. You can opt-out of non-essential communications at any time.
    </Text>

    <Text style={styles.subTitle}>6. Cookies and Tracking</Text>
    <Text style={styles.bodyText}>
      We may use cookies to improve your user experience. You may disable cookies in your browser settings.
    </Text>

    <Text style={styles.subTitle}>7. Changes to This Policy</Text>
    <Text style={styles.bodyText}>
      We may update this Privacy Policy. You will be notified of significant changes through the platform.
    </Text>
  </View>
</ScrollView>

    </>
  );
};

export default PrivcyPlcy;

const styles = StyleSheet.create({
  containerStyle: {
    backgroundColor: color.wite,
    paddingTop: 20,
  },
  headCont: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '500',
    color: '#1f3c88',
    marginBottom:10 ,
  },
  lastUpdated: {
    fontSize: 14,
    fontWeight: '600',
    color: color.gry,
    // marginTop: 10,
  
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1261A0',
    marginTop: 20,
    // marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6194C2',
    marginTop: 10,
    marginBottom: 5,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
 
  
});

